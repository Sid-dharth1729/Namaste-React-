/*
const heading = React.createElement("h1",
    {
        id:"heading", xyz:"abc" //attribute
    }, 
    "Hello World By ReactJS!"); //childern  //atrribute+childern = props

console.log(heading);   //it is an object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading); //render convert object to Html element
*/

/*
    <div id="parent">
        <div id="child1">
            <h1>I am H1 tag</h1>
            <h2>I am H2 tag</h2>
        </div>
        <div id="child2">
            <h1>I am H1 tag in child 2</h1>
            <h2>I am H2 tag in child 2</h2>
        </div>
    </div>
*/

const parent = React.createElement("div", {id:"parent"}, 
    [   //both child will be in array
        React.createElement("div", {id:"child1"}, 
            [ 
            React.createElement("h1", {}, "I am H1 tag"),
            React.createElement("h2", {}, "I am H2 tag"), //for two sibling childer should be array
            ]
        ),
    React.createElement("div", {id:"child2"}, 
            [ 
                React.createElement("h1", {}, "I am H1 tag in child 2"),
                React.createElement("h2", {}, "I am H2 tag in child 2"), //for two sibling childer should be array
            ]
        )
    ]

)

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);    //.render() means replacing the existing things inside the root