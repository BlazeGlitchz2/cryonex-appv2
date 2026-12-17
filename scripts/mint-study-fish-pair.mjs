// Offline owner utility. Keep stdout private: it is an access capability.
import {
  canonicalFishHost, configuredFishHosts, issueFishToken, pairingKey,
} from "../src/lib/study-fish-token.mjs";

const host = canonicalFishHost(process.argv[2]);
const key = pairingKey(process.env.STUDY_FISH_PAIRING_SECRET);
if (!host || !key || !configuredFishHosts(process.env.STUDY_FISH_HOSTS).has(host)) {
  console.error("Use an explicitly configured STUDY_FISH_HOSTS hostname and the server-side pairing secret.");
  process.exitCode = 1;
} else {
  console.log("https://" + host + "/personalize#fish-pair=" + issueFishToken("invite", host, key));
}
