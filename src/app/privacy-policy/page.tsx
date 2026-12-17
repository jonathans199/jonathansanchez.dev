import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "Privacy policy for Jonathan Sanchez's mobile apps: what data is collected, how it is used and how in-app purchases are handled.",
  path: "/privacy-policy",
});

// App store listings link here; keep the wording unless Jonathan changes it
const iap = [
  "Payment will be charged to your iTunes Account at confirmation of purchase.",
  "Your subscription automatically renews unless auto-renewal is turned off at least 24 hours before the end of the current subscription.",
  "Your account will be charged for a renewed subscription within 24 hours prior to the end of current subscription.",
  "Subscription duration as agreed within the app with its price.",
  "You can manage your subscription and switch off the auto-renewal by accessing your account settings after purchase.",
  "You cannot cancel the current subscription during the active subscription period.",
  "Subscriptions may be managed by the user and auto-renewal may be turned off by going to the user's Account Settings after purchase.",
  "All personal data is handled under the terms and conditions of our privacy policy.",
];

const h2 = "mt-14 font-display text-3xl font-bold tracking-[-0.02em] text-paper";

export default function PrivacyPolicyPage() {
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <h1 className="font-display text-[clamp(52px,9vw,150px)] leading-[0.88] font-extrabold tracking-[-0.045em]">
        Privacy policy<span className="text-accent">.</span>
      </h1>
      <div className="mt-12 max-w-[68ch] text-lg text-muted [&_p]:mt-5">
        <p>
          When you use our services, or install any App you&apos;re trusting us with your information. We understand this is a big responsibility and work hard to protect your information and put you in control. This Privacy Policy was last modified on 11/03/2019. This page informs &amp; help you understand what information we collect, why we collect it, and how you can update, manage, export, and delete your information. We do not collect or store any information on your use of our Apps.
        </p>
        <h2 className={h2}>Information Collection &amp; Use</h2>
        <p>
          We do not track your usage, location, or any other information. Once our applications are installed on your mobile device, they do not communicate with our servers in any way. Some of our Apps use camera APIs which uses the camera system to track the movement of your eyes, mouth, and face. In order for this functionality to be possible, the app requires access to your device&apos;s camera. This access can be toggled on or off at any time in your device&apos;s settings. The camera images and resulting depth data are only used for specific app features. No information is collected and nothing is stored locally or remotely. Camera access is required to get depth data from the device&apos;s APIs. Face data is never stored remotely, given to third parties, or used for any purposes. The image reader data only remains on your device, and never leaves your device at any time. This data is stored on the device only for the duration of your current app session. After deleting the App all data within the app will also be deleted.
        </p>
        <h2 className={h2}>Log Data</h2>
        <p>
          Due to the ways App Store and Google Play Store works, we receive information regarding when you purchase one of our apps. All mobile apps receive this information (not just the apps belonging to Jonathan Sanchez). However, the developer will not collect or store this information. We have no interest in this information.
        </p>
        <p>For our free applications, we use AdMob for mobile advertising. We do not sell any information regarding our users. For our paid applications, we do not use advertising.</p>
        <h2 className={h2}>IAP Service Conditions</h2>
        <ul className="mt-5 grid gap-2">
          {iap.map((t) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-accent" />
              {t}
            </li>
          ))}
        </ul>
        <h2 className={h2}>Changes To This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. You are advised to review this Privacy Policy periodically for any changes. We strongly believe that you are entitled to your own privacy. We will always respect your privacy.
        </p>
      </div>
    </main>
  );
}
