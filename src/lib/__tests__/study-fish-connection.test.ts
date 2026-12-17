import { describe, expect, it, vi } from "vitest";
import {
  FISH_CONNECTION_REQUEST, fishLinkError, readFishAccess, takeFishInvite,
} from "@/lib/study-fish-connection";

describe("Fish Audio browser pairing", () => {
  it("consumes the URL fragment and keeps app navigation state", () => {
    const location = { hash: "#fish-pair=mock.invite", pathname: "/personalize", search: "?from=lesson" };
    const history = { replaceState: vi.fn(), state: { current: "personalize" } };
    expect(takeFishInvite(location, history)).toBe("mock.invite");
    expect(history.replaceState).toHaveBeenCalledExactlyOnceWith(history.state, "", "/personalize?from=lesson#sound");
  });

  it("leaves ordinary links and other pages alone, but clears malformed invite fragments", () => {
    const history = { replaceState: vi.fn(), state: null };
    expect(takeFishInvite({ hash: "#sound", pathname: "/personalize", search: "" }, history)).toBeNull();
    expect(takeFishInvite({ hash: "#fish-pair=mock", pathname: "/library", search: "" }, history)).toBeNull();
    expect(history.replaceState).not.toHaveBeenCalled();
    expect(takeFishInvite({ hash: "#fish-pair=", pathname: "/personalize", search: "" }, history)).toBe("");
    expect(history.replaceState).toHaveBeenCalledExactlyOnceWith(null, "", "/personalize#sound");
  });

  it("exposes only confirmed capabilities and known status codes", () => {
    expect(readFishAccess({ fish: true, pairing: "paired" })).toEqual({ fish: true, pairing: "paired" });
    expect(readFishAccess({ fish: true })).toEqual({ fish: true, pairing: null });
    expect(readFishAccess({ fish: false, pairing: "available" })).toEqual({ fish: false, pairing: "available" });
    expect(readFishAccess({ fish: "true", pairing: "paired" })).toEqual({ fish: false, pairing: null });
    expect(fishLinkError({ error: "invalid" })).toBe("invalid");
    expect(fishLinkError({ error: "rate_limited" })).toBe("rate_limited");
    expect(fishLinkError({ error: "don't put arbitrary response details in the UI" })).toBe("unavailable");
  });

  it("limits all pairing requests to the current origin without caching or following redirects", () => {
    expect(FISH_CONNECTION_REQUEST).toEqual({
      cache: "no-store", credentials: "same-origin", mode: "same-origin", redirect: "error", referrerPolicy: "no-referrer",
    });
  });
});
