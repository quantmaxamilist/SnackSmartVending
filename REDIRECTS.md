# URLs

The old site had four pages. The new site keeps all four at exactly the same addresses, so no redirects
are needed:

| Old | New |
|---|---|
| https://snacksmartvending.co.uk/ | / |
| https://snacksmartvending.co.uk/services/ | /services/ |
| https://snacksmartvending.co.uk/about/ | /about/ |
| https://snacksmartvending.co.uk/enquiries/ | /enquiries/ |

The old Yoast sitemap (`/sitemap.xml`, `/page-sitemap.xml`) is replaced by `/sitemap-index.xml`;
`/sitemap.xml` redirects to it (vercel.json and public/_redirects).
