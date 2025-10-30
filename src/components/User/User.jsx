import React from 'react';

const User = (props) => {
    const familiar = props.familiar;
    let greetings;
    if(familiar){
        greetings = <p>Welcome, my friend.</p>;
    }else {
        greetings = <p>Who the hell are you?</p>;
    }

    const greetings2 = familiar ? <p>Welcome, my friend.</p> : <p>Who the hell are you?</p>;

    // const number = 8;
    // const greetings3 = number > 5 ? 'hello' : 'gello';


    return (
        <div>
            <div>
                <h2>Greetings</h2>
                {greetings}
            </div>
            <div>
                <h2>Food</h2>
                {
                    familiar
                        ? <p>I will by Food for you.</p>
                        : <p> Lets eat his his whose whose?</p>
                }
            </div>
            <div>
                <h2>Connection</h2>
                {
                    familiar && <p>Let's join my facebook.</p>
                }
            </div>
        </div>
    );
};

export default User;
