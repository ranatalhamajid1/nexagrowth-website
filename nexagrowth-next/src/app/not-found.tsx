import React from "react";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Navigation activeRoute="other" />
      <main id="main-content">
        <PageHeader breadcrumb="Not found" title="This page is not here" description="The link may be old, or the address may have a typo. These pages can help.">
          <div className="row">
            <Link href="/" className="btn">Go to home</Link>
            <Link href="/services" className="btn line">Services</Link>
            <Link href="/tools" className="btn line">Free tools</Link>
          </div>
        </PageHeader>
      </main>
      <Footer />
    </>
  );
}
