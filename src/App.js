function App() {
  return (
    <div style={{ width: "100%", minHeight: "100vh", padding: "20px", boxSizing: "border-box" }}>
      <iframe
        src="https://api.leadconnectorhq.com/widget/form/hVDb1giFkkH7oC9guYdS"
        style={{
          width: "100%",
          height: "1200px",
          border: "none",
          borderRadius: "3px"
        }}
        id="inline-hVDb1giFkkH7oC9guYdS"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        title="UPS Application"
      ></iframe>

      <script src="https://link.msgsndr.com/js/form_embed.js"></script>
    </div>
  );
}

export default App;
