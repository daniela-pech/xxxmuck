import { Header } from "../Header/Header";
import { Products } from "../Products/Products";

export function Homepage() {
  return (
    <>
      <Header />
      <h1>Aktuální nabídka</h1>
      <p>
        Nejnovější prémiové produkty od předních českých designerů. <br />
        Doprava zdarma až k vám domů, na cenu nehleďte.
      </p>
      <div className="products">
        <Products />
      </div>
    </>
  );
}
