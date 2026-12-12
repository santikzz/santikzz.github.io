import { Html, Head, Main, NextScript } from "next/document";

const GTM_ID = "GTM-KC8PZ96F";

export default function Document() {
    return (
        <Html lang="en" className="dark">
            <Head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
                    }}
                />
                <link rel="icon" href="/favicon.ico" sizes="64x64" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#14130f" />
                <link
                    rel="preload"
                    href="/fonts/sorts-mill-goudy-400-latin.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
                {/* without javascript the entrance animations never run, so show their end state */}
                <noscript>
                    <style>{`[data-motion]{opacity:1!important;transform:none!important;filter:none!important;stroke-dasharray:none!important}`}</style>
                </noscript>
            </Head>
            <body className="antialiased">
                <noscript>
                    <iframe
                        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                        height="0"
                        width="0"
                        style={{ display: "none", visibility: "hidden" }}
                    />
                </noscript>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
