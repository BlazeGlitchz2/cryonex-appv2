import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { LessonAudio, StudyAudioProvider } from "@/components/study/StudyAudio";
import { narrationChunks } from "@/lib/study-audio";

afterEach(() => { vi.unstubAllGlobals(); });

it("shows a lesson transcript after Listen, replays and advances the active part, then dismisses on Stop", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const speak = vi.fn((phrase: { onstart?: () => void }) => phrase.onstart?.());
  vi.stubGlobal("SpeechSynthesisUtterance", class {constructor(public text: string) {}});
  vi.stubGlobal("speechSynthesis", {
    getVoices: () => [{name:"Test voice",voiceURI:"test",lang:"en-GB",localService:true,default:true}],
    speak, pause:vi.fn(), resume:vi.fn(), cancel:vi.fn(),
  });
  const request = vi.fn<typeof fetch>(async () => Response.json({fish:false,pairing:null}));
  vi.stubGlobal("fetch", request);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const text = "Identify the force acting on the book and which other object exerts it. ".repeat(5);
  const lines = narrationChunks(text);
  function click(label: string) {
    const button = [...host.querySelectorAll("button")].find(b => b.textContent === label || b.getAttribute("aria-label") === label);
    expect(button).toBeTruthy();
    act(() => button!.click());
  }
  try {
    await act(async () => {
      root.render(<StudyAudioProvider><LessonAudio text={text} lessonId="worksheet-9-q1" section="worksheet" step={1} /></StudyAudioProvider>);
    });
    expect(host.textContent).not.toContain(lines[0]);
    expect(speak).not.toHaveBeenCalled();
    click("Listen");
    const transcript = () => host.querySelector('[aria-label="Narration transcript"]');
    expect(transcript()?.textContent).toContain(lines[0]);
    expect(transcript()?.textContent).toContain("Part 1 of " + lines.length);
    click("Pause"); expect(transcript()?.textContent).toContain("Paused");
    click("Replay this part"); expect(speak).toHaveBeenCalledTimes(2);
    click("Next part");
    expect(transcript()?.textContent).toContain("Part 2 of " + lines.length);
    expect(transcript()?.textContent).toContain(lines[1]);
    click("Stop narration"); expect(transcript()).toBeNull();
    expect(request.mock.calls.some(([, init]) => init?.method === "POST")).toBe(false);
  } finally { act(() => root.unmount()); host.remove(); }
});
