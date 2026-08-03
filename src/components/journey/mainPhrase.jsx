import { useStore } from "@nanostores/react";
import { $varActualStation } from '../../utils/store';

function MainPhrase() {
    const station = useStore($varActualStation);

    if (!station) {
        return (
            <div>
                test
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