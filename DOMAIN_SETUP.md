# DOMAIN_SETUP.md

## Current Published URL

The site is currently published through GitHub Pages repository deploy and is being prepared for the client domain:

```text
https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/
https://psyxomedegine.ru/
```

Production Vite base path during the transition:

```text
VITE_BASE_PATH=./
```

Relative asset paths keep the site usable both on the repository URL and on the custom domain while DNS propagates.

## Custom Domain

Confirmed client domain:

```text
psyxomedegine.ru
```

Published artifact should include this file only after the client changes DNS to GitHub Pages:

```text
public-yegine/CNAME
```

with:

```text
psyxomedegine.ru
```

GitHub Pages custom domain should then be set to:

```text
psyxomedegine.ru
```

Canonical and Open Graph URLs in `index.html` point to:

```text
https://psyxomedegine.ru/
```

## DNS Notes

Current DNS check before the client changes records:

```text
psyxomedegine.ru      A 95.163.244.138
www.psyxomedegine.ru  A 95.163.244.138
```

These old records must be replaced.

For the apex/root domain:

```text
A @ 185.199.108.153
A @ 185.199.109.153
A @ 185.199.110.153
A @ 185.199.111.153
```

For `www`:

```text
CNAME www pavelgalkin1985-dot.github.io
```

See `CLIENT_DOMAIN_INSTRUCTIONS.md` for the client-facing instructions.

Important: do not publish `public-yegine/CNAME` before DNS points to GitHub Pages. GitHub Pages deployment can fail while the domain still points to the old host and the certificate is not ready.

After DNS is active:

1. Check GitHub Pages custom domain verification.
2. Enable or verify HTTPS.
3. Test both HTTP and HTTPS redirects.
4. Re-run browser checks on desktop and mobile.
