import festivalHtml from "../imports/pasted_text/festival-nehvaleznosti.html?raw";

export default function App() {
  return (
    <iframe
      title="Festival (ne)hvaleznosti preview"
      srcDoc={festivalHtml}
      style={{
        width: "100vw",
        height: "100dvh",
        border: 0,
        display: "block",
        background: "#0e0d0b",
      }}
    />
  );
}
