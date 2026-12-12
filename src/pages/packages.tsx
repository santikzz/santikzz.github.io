import Head from "next/head";
import Link from "next/link";
import { absoluteUrl } from "@/components/seo";

// /packages moved into /tools. a static host cannot send a 301, so this page redirects in the browser.
export default function PackagesRedirect() {
    return (
        <>
            <Head>
                <title>Moved to Tools and open source</title>
                <meta httpEquiv="refresh" content="0;url=/tools" />
                <link rel="canonical" href={absoluteUrl("/tools")} />
            </Head>
            <p className="mx-auto max-w-7xl px-6 pt-40 pb-24 lg:px-8">
                This page moved to{" "}
                <Link href="/tools" className="underline">
                    Tools and open source
                </Link>
                .
            </p>
        </>
    );
}
