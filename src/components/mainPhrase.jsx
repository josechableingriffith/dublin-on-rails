import { useStore } from "@nanostores/react";
import { $varActualStation } from '../store';

function MainPhrase() {
    const station = useStore($varActualStation);

    if (!station) {
        return (
            <div>
                <div>
                    <h2>Your are in your way to</h2>
                    <h1>Malahide</h1>
                </div>
                <div>
                    <ul>
                        <p>Most Visit</p>
                        <li>
                            Malahaide Castle:
                            <p>Built in the 12th century, Malahide Castle is one of Ireland's oldest castles and one of Dublin's most popular attractions. It was home to the Talbot family for almost 800 years before becoming a public heritage site.</p>
                        </li>
                        <li>
                            Casino Model Railway Museum:
                            <p>The Casino Model Railway Museum is home to one of Ireland's finest collections of model trains. Located inside the beautifully restored 19th-century Casino Cottage, the museum showcases the handcrafted railway models created by Cyril Fry alongside interactive exhibits that explore the history and development of Irish railways.</p>
                        </li>
                    </ul>
                    <ul>
                        <p>Must Try Nearby:</p>
                        <li>
                            Avoca Malahide:
                            A favourite for brunch, homemade cakes and Irish dishes. Located inside the beautiful grounds of Malahide Castle—perfect for a relaxing break after your visit.
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
    else {
        return (
            <div>
                <div>
                    <h2>You have arrived to</h2>
                    <h1>{station}</h1>
                </div>
                <div>
                    <h4>Explore {station}</h4>
                    <button>Keep exploring</button>
                </div>
                
            </div>
            
        );
    }   
}

export default MainPhrase;