import Contact from "./components/contact";
import felix from './images/felix.png';
import fluffykins from './images/fluffykins.png';
import mrWhiskerson from './images/mr-whiskerson.png';
import pumpkin from './images/pumpkin.png';

function App() {
    return (
        <div className="contacts">
            <Contact
                img={fluffykins}
                name="Fluff"
                phone="(212) 555-2345"
                email="fluff@example.com"
            />
            <Contact
                img={felix}
                name="Felix"
                phone="(212) 555-2345"
                email="felix@example.com"
            />
            <Contact
                img={mrWhiskerson}
                name="Mr. Whiskerson"
                phone="(212) 555-2345"
                email="mrwhiskerson@example.com"
            />
            <Contact
                img={pumpkin}
                name="Pumpkin"
                phone="(212) 555-2345"
                email="pumpkin@example.com"
            />
        </div>
    );
}
export default App;