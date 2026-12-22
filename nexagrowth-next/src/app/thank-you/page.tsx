import React from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <>
      <Navigation activeRoute="other" />
      <main id="main-content">
        <PageHeader breadcrumb="Thank you" title="We have your message" description="We will read it and reply with questions or a clear next step, usually within 24 hours.">
          <div className="row">
            <Link href="/work" className="btn">See our work</Link>
            <Link href="/" className="btn line">Back to home</Link>
          </div>
        </PageHeader>
      </main>
      <Footer />
    </>
  );
}
