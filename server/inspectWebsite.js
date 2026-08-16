/**
 * Fetches a public URL and returns scored metadata, optimization,
 * and automation-recommendation analysis.
 */

function normalizeUrl(input) {
  let raw = String(input || '').trim()
  if (!raw) throw new Error('Enter a website URL.')
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`
  const url = new URL(raw)
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Only http and https URLs are supported.')
  }
  return url.toString()
}

function getMeta(html, attr, value) {
  const patterns = [
    new RegExp(`<meta[^>]+${attr}=["']${value}["'][^>]+content=["']([^"']*)["'][^>]*>`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+${attr}=["']${value}["'][^>]*>`, 'i'),
  ]
  for (const pattern of patterns) {
    const match = html.match(pattern)
    if (match?.[1]) return match[1].trim()
  }
  return ''
}

function getTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return match?.[1]?.replace(/\s+/g, ' ').trim() || ''
}

function extractJsonLd(html) {
  const blocks = []
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  let match
  while ((match = re.exec(html))) {
    const raw = match[1].trim()
    try {
      blocks.push({ valid: true, data: JSON.parse(raw), raw })
    } catch {
      blocks.push({ valid: false, data: null, raw: raw.slice(0, 280) })
    }
  }
  return blocks
}

function countMatches(html, re) {
  return (html.match(re) || []).length
}

function detectSignals(html, url) {
  const lower = html.toLowerCase()
  const host = new URL(url).hostname
  return {
    hasForms: /<form[\s>]/i.test(html),
    hasEmailCapture: /type=["']email["']/i.test(html) || /newsletter|subscribe/i.test(html),
    hasBooking: /calendly|cal\.com|book.?a.?call|schedule|appointment/i.test(lower),
    hasEcommerce: /shopify|woocommerce|add to cart|stripe\.com|snipcart/i.test(lower),
    hasChat: /intercom|drift|crisp\.chat|tidio|livechat|zendesk/i.test(lower),
    hasCrm: /hubspot|salesforce|marketo|pardot|activecampaign|klaviyo/i.test(lower),
    hasAnalytics: /google-analytics|gtag\(|googletagmanager|segment\.com|hotjar|mixpanel/i.test(lower),
    hasPhone: /tel:|\(\d{3}\)|\d{3}[-.\s]\d{3}[-.\s]\d{4}/.test(html),
    hasContactPage: /contact|get in touch|request a quote/i.test(lower),
    hasBlog: /\/blog|articles|insights|resources/i.test(lower),
    isLocalBiz: /hours|location|directions|near me|serving/i.test(lower),
    host,
  }
}

function scoreMetadata(html, jsonLd) {
  const checks = []
  const title = getTitle(html)
  const description = getMeta(html, 'name', 'description')
  const ogTitle = getMeta(html, 'property', 'og:title')
  const ogDescription = getMeta(html, 'property', 'og:description')
  const ogImage = getMeta(html, 'property', 'og:image')
  const twitterCard = getMeta(html, 'name', 'twitter:card')
  const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) || [])[1] || ''
  const robots = getMeta(html, 'name', 'robots')

  const push = (id, label, pass, weight, detail) => {
    checks.push({ id, label, pass, weight, detail })
  }

  push('title', 'Document title', Boolean(title), 15, title ? `"${title.slice(0, 80)}"` : 'Missing <title>')
  push(
    'title-length',
    'Title length (30–60 chars)',
    title.length >= 30 && title.length <= 60,
    8,
    title ? `${title.length} characters` : 'No title to measure',
  )
  push('description', 'Meta description', Boolean(description), 15, description ? `"${description.slice(0, 100)}…"` : 'Missing meta description')
  push(
    'description-length',
    'Description length (120–160)',
    description.length >= 120 && description.length <= 160,
    8,
    description ? `${description.length} characters` : 'No description to measure',
  )
  push('og-title', 'Open Graph title', Boolean(ogTitle), 10, ogTitle || 'Missing og:title')
  push('og-description', 'Open Graph description', Boolean(ogDescription), 8, ogDescription ? 'Present' : 'Missing og:description')
  push('og-image', 'Open Graph image', Boolean(ogImage), 10, ogImage ? 'Present' : 'Missing og:image')
  push('twitter', 'Twitter card', Boolean(twitterCard), 6, twitterCard || 'Missing twitter:card')
  push('canonical', 'Canonical URL', Boolean(canonical), 8, canonical || 'Missing canonical link')
  push('jsonld', 'JSON-LD structured data', jsonLd.length > 0, 10, jsonLd.length ? `${jsonLd.length} block(s)` : 'No application/ld+json found')
  push('jsonld-valid', 'Valid JSON-LD', jsonLd.length === 0 ? false : jsonLd.every((b) => b.valid), 7, jsonLd.length ? (jsonLd.every((b) => b.valid) ? 'All blocks parse' : 'One or more blocks are invalid JSON') : 'No JSON-LD')
  push('robots', 'Robots meta not blocking', !/noindex/i.test(robots), 5, robots || 'No restrictive robots meta')

  const earned = checks.reduce((sum, c) => sum + (c.pass ? c.weight : 0), 0)
  const total = checks.reduce((sum, c) => sum + c.weight, 0)
  return {
    score: Math.round((earned / total) * 100),
    checks,
    extracted: {
      title,
      description,
      ogTitle,
      ogDescription,
      ogImage,
      twitterCard,
      canonical,
      robots,
      jsonLdCount: jsonLd.length,
      jsonLdTypes: jsonLd
        .filter((b) => b.valid)
        .flatMap((b) => {
          const data = b.data
          if (Array.isArray(data)) return data.map((d) => d['@type']).filter(Boolean)
          if (data?.['@graph']) return data['@graph'].map((d) => d['@type']).filter(Boolean)
          return data?.['@type'] ? [data['@type']] : []
        }),
    },
  }
}

function scoreOptimizations(html, headers, url) {
  const checks = []
  const push = (id, label, pass, weight, detail) => checks.push({ id, label, pass, weight, detail })

  const isHttps = url.startsWith('https://')
  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html)
  const hasCharset = /<meta[^>]+charset=/i.test(html) || /charset=/i.test(headers['content-type'] || '')
  const images = countMatches(html, /<img\b/gi)
  const imagesWithAlt = countMatches(html, /<img\b[^>]*\balt=/gi)
  const h1 = countMatches(html, /<h1\b/gi)
  const scripts = countMatches(html, /<script\b/gi)
  const lazy = countMatches(html, /loading=["']lazy["']/gi)
  const encoding = headers['content-encoding'] || ''
  const hasCompression = /gzip|br|deflate/i.test(encoding)
  const hasPreconnect = /rel=["']preconnect["']/i.test(html)
  const hasManifest = /rel=["']manifest["']/i.test(html)
  const inlineStyles = countMatches(html, /<style\b/gi)

  push('https', 'Served over HTTPS', isHttps, 18, isHttps ? 'Secure connection' : 'Site is not on HTTPS')
  push('viewport', 'Mobile viewport meta', hasViewport, 12, hasViewport ? 'Present' : 'Missing viewport meta')
  push('charset', 'Character encoding declared', hasCharset, 8, hasCharset ? 'Present' : 'Missing charset')
  push('h1', 'Single clear H1', h1 === 1, 10, `Found ${h1} H1 heading(s)`)
  push(
    'image-alt',
    'Images include alt text',
    images === 0 ? true : imagesWithAlt / images >= 0.7,
    14,
    images ? `${imagesWithAlt}/${images} images have alt` : 'No images detected',
  )
  push('lazy', 'Lazy-loaded images', images === 0 ? true : lazy > 0, 8, lazy ? `${lazy} lazy image(s)` : 'No loading="lazy" found')
  push('scripts', 'Script weight under control', scripts <= 25, 10, `${scripts} script tags`)
  push('compression', 'Response compression', hasCompression, 10, encoding || 'No content-encoding header')
  push('preconnect', 'Resource hints (preconnect)', hasPreconnect, 5, hasPreconnect ? 'Present' : 'No preconnect hints')
  push('inline-css', 'Limited inline CSS blocks', inlineStyles <= 4, 5, `${inlineStyles} style block(s)`)

  const earned = checks.reduce((sum, c) => sum + (c.pass ? c.weight : 0), 0)
  const total = checks.reduce((sum, c) => sum + c.weight, 0)
  return {
    score: Math.round((earned / total) * 100),
    checks,
    stats: { images, imagesWithAlt, h1, scripts, lazy, encoding: encoding || null, hasManifest },
  }
}

function buildAutomationRecommendations(signals, metadata, optimizations) {
  const recs = []

  const add = (priority, title, reason, implementation) => {
    recs.push({ priority, title, reason, implementation })
  }

  if (signals.hasForms || signals.hasEmailCapture || signals.hasContactPage) {
    add(
      'high',
      'Lead capture → CRM automation',
      'Forms or contact pathways were detected, but leads often stall without enrichment and routing.',
      'Capture every submission, enrich the contact, sync to CRM, and trigger an AI follow-up sequence within seconds.',
    )
  } else {
    add(
      'high',
      'Add conversion capture + follow-up engine',
      'No clear lead-capture pattern was found on the homepage HTML.',
      'Install a consultation form or booking CTA wired to CRM assignment, reminders, and pipeline stages.',
    )
  }

  if (!signals.hasBooking && (signals.hasContactPage || signals.isLocalBiz || signals.hasPhone)) {
    add(
      'high',
      'Automated booking & qualification',
      'The site invites contact, but scheduling still looks manual.',
      'Add a booking flow with AI qualification, calendar sync, reminders, and no-show recovery.',
    )
  }

  if (signals.hasEcommerce) {
    add(
      'high',
      'Cart & post-purchase automation',
      'Commerce signals were detected.',
      'Automate abandoned-cart recovery, order status messaging, and VIP win-back sequences.',
    )
  }

  if (!signals.hasCrm) {
    add(
      'medium',
      'CRM + attribution layer',
      'No major CRM snippet was detected in the page source.',
      'Connect HubSpot/Salesforce (or equivalent) so every web event maps to pipeline and revenue.',
    )
  }

  if (!signals.hasAnalytics || optimizations.score < 70) {
    add(
      'medium',
      'Conversion analytics & anomaly alerts',
      'Analytics coverage or technical health looks incomplete.',
      'Instrument funnels, alert on form drop-off, and weekly AI-generated performance briefs.',
    )
  }

  if (metadata.score < 75) {
    add(
      'medium',
      'Metadata & schema automation',
      'JSON/meta coverage is leaving social and search clarity on the table.',
      'Auto-generate Open Graph, Twitter, and JSON-LD from a single content source of truth.',
    )
  }

  if (signals.hasChat) {
    add(
      'medium',
      'Chat → qualified pipeline handoff',
      'A chat widget is present.',
      'Route chat intents into CRM with AI summarization, owner assignment, and SLA timers.',
    )
  } else if (signals.hasForms || signals.hasContactPage) {
    add(
      'low',
      'Always-on AI concierge',
      'Visitors may leave before submitting a form.',
      'Deploy an AI assistant that answers FAQs and books meetings after hours.',
    )
  }

  if (signals.hasBlog) {
    add(
      'low',
      'Content → lead magnet automation',
      'Content/resources were detected.',
      'Gate high-value assets, score engagement, and nurture readers into demos automatically.',
    )
  }

  add(
    'low',
    'Ops reporting autopilot',
    'Teams waste hours assembling status from disconnected tools.',
    'Nightly digests of leads, bookings, response times, and revenue movement — delivered to Slack/email.',
  )

  const order = { high: 0, medium: 1, low: 2 }
  return recs.sort((a, b) => order[a.priority] - order[b.priority]).slice(0, 7)
}

export async function inspectWebsite(inputUrl) {
  const url = normalizeUrl(inputUrl)
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12000)

  let response
  try {
    response = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'user-agent':
          'Mozilla/5.0 (compatible; CompanyNameInspector/1.0; +https://localhost) AppleWebKit/537.36',
        accept: 'text/html,application/xhtml+xml',
      },
    })
  } catch (error) {
    clearTimeout(timeout)
    if (error.name === 'AbortError') throw new Error('Timed out while fetching that website.')
    throw new Error('Could not reach that website. Check the URL and try again.')
  }
  clearTimeout(timeout)

  if (!response.ok) {
    throw new Error(`Website responded with status ${response.status}.`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (!/text\/html|application\/xhtml\+xml/i.test(contentType) && contentType) {
    // still attempt if servers omit/mislabel content-type
  }

  const html = await response.text()
  if (!html || html.length < 40) {
    throw new Error('The response did not look like a usable HTML page.')
  }

  // Cap analysis payload size for safety
  const clipped = html.slice(0, 900_000)
  const headerObj = {}
  response.headers.forEach((value, key) => {
    headerObj[key] = value
  })

  const jsonLd = extractJsonLd(clipped)
  const metadata = scoreMetadata(clipped, jsonLd)
  const optimizations = scoreOptimizations(clipped, headerObj, response.url || url)
  const signals = detectSignals(clipped, response.url || url)
  const automation = buildAutomationRecommendations(signals, metadata, optimizations)

  const overall = Math.round(metadata.score * 0.4 + optimizations.score * 0.35 + (automation.filter((a) => a.priority === 'high').length <= 2 ? 78 : 62) * 0.25)

  return {
    url: response.url || url,
    fetchedAt: new Date().toISOString(),
    overall,
    metadata,
    optimizations,
    businessSignals: signals,
    automationRecommendations: automation,
    summary: {
      metadataScore: metadata.score,
      optimizationScore: optimizations.score,
      highPriorityAutomations: automation.filter((a) => a.priority === 'high').length,
      jsonLdTypes: metadata.extracted.jsonLdTypes,
    },
  }
}

export function createInspectApiPlugin() {
  const handler = async (req, res, next) => {
    if (req.method === 'OPTIONS' && req.url?.startsWith('/api/inspect')) {
      res.statusCode = 204
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      res.end()
      return
    }

    if (req.method !== 'POST' || req.url?.split('?')[0] !== '/api/inspect') {
      next()
      return
    }

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Content-Type', 'application/json')

    try {
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
      const result = await inspectWebsite(body.url)
      res.statusCode = 200
      res.end(JSON.stringify(result))
    } catch (error) {
      res.statusCode = error.message?.includes('Enter') || error.message?.includes('Only http') ? 400 : 422
      res.end(JSON.stringify({ error: error.message || 'Inspection failed.' }))
    }
  }

  return {
    name: 'website-inspect-api',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}
