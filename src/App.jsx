
import FAQ from "./components/FAQ/FAQ";
import faqData from "./data/faqData";

function App() {
  return (
    <main>
      <FAQ
        items={faqData}
        defaultOpenId={1}
        allowMultiple={false}
      />
    </main>
  );
}

export default App;
