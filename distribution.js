(() => {
  const allowedKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ref']
  const CONTACT_EMAIL = 'support@evelyn-ai.com'

  function clean(value) {
    if (typeof value !== 'string') return ''
    return value
      .trim()
      .replace(/[^a-zA-Z0-9._ -]/g, '')
      .slice(0, 80)
  }

  function readAttribution() {
    const params = new URLSearchParams(window.location.search)
    const current = {}
    for (const key of allowedKeys) {
      const value = clean(params.get(key) || '')
      if (value) current[key] = value
    }

    if (Object.keys(current).length > 0) {
      try {
        window.sessionStorage.setItem('partspan-attribution', JSON.stringify(current))
      } catch {
        // Attribution is optional; never block the page.
      }
      return current
    }

    try {
      const stored = JSON.parse(window.sessionStorage.getItem('partspan-attribution') || '{}')
      return Object.fromEntries(
        Object.entries(stored)
          .filter(([key, value]) => allowedKeys.includes(key) && clean(value))
          .map(([key, value]) => [key, clean(value)]),
      )
    } catch {
      return {}
    }
  }

  function buildInquiryBody(attribution) {
    const role = (document.getElementById('pilot-role')?.value || '').trim() || '(not specified)'
    const tools = (document.getElementById('pilot-tools')?.value || '').trim() || '(not specified)'
    const notes = (document.getElementById('pilot-notes')?.value || '').trim() || '(not specified)'

    const lines = [
      'Hi Revstage team,',
      '',
      'We would like to discuss a private evaluation of Revstage for our hardware workflow.',
      '',
      'Workflow summary (non-confidential):',
      `- Team / role: ${role}`,
      `- Current BOM tools: ${tools}`,
      `- Evaluation goals: ${notes}`,
    ]

    const entries = Object.entries(attribution)
    if (entries.length > 0) {
      lines.push('', 'Voluntary referral attribution:')
      for (const [key, value] of entries) {
        lines.push(`- ${key}: ${value}`)
      }
    }

    return lines.join('\n')
  }

  const attribution = readAttribution()
  const form = document.getElementById('pilot-form')
  const copyBtn = document.getElementById('pilot-copy')
  const statusEl = document.getElementById('pilot-status')

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      const subject = 'Revstage Private Evaluation Inquiry'
      const body = buildInquiryBody(attribution)
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailto
      if (statusEl) {
        statusEl.textContent = `Opening your email client to ${CONTACT_EMAIL}. Using webmail? Click "Copy inquiry text" instead.`
      }
    })
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = `To: ${CONTACT_EMAIL}\nSubject: Revstage Private Evaluation Inquiry\n\n${buildInquiryBody(attribution)}`
      try {
        await navigator.clipboard.writeText(text)
        if (statusEl) {
          statusEl.textContent = `Copied inquiry template to clipboard. Paste into an email to ${CONTACT_EMAIL}.`
        }
      } catch {
        if (statusEl) {
          statusEl.textContent = `Email ${CONTACT_EMAIL} directly with your team size, BOM tools, and evaluation goals.`
        }
      }
    })
  }
})()
