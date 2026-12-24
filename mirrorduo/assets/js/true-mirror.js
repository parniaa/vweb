// The video goes straight from the camera to this page. Nothing is recorded or sent.
{
  const $ = (id) => document.getElementById(id);
  const video = $("video"), note = $("note"), start = $("start"), flip = $("flip"), stop = $("stop");
  let stream = null;
  const show = (on) => { video.hidden = flip.hidden = stop.hidden = !on; note.hidden = start.hidden = on; };
  const end = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; video.srcObject = null; show(false); };
  start.addEventListener("click", async () => {
    start.disabled = true;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      video.srcObject = stream; show(true); await video.play();
    } catch (e) {
      end();
      note.textContent = e.name === "NotAllowedError" ? "The camera is blocked. Allow camera access for this site in your browser, then try again."
        : e.name === "NotFoundError" ? "No camera was found on this device."
        : "The camera could not start. Close other apps that use it, or open this page in Safari or Chrome.";
    }
    start.disabled = false;
  });
  flip.addEventListener("click", () => {
    const mirrored = video.classList.toggle("flip");
    flip.textContent = mirrored ? "Show true mirror" : "Show normal mirror";
    $("state").textContent = mirrored ? "Normal mirror: left and right as in a bathroom mirror." : "True mirror: unflipped, the way a photo shows you.";
  });
  stop.addEventListener("click", end);
  addEventListener("pagehide", end);
}
