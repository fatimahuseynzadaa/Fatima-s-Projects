import React from 'react';
import ReactDOM from 'react-dom';


class App extends React.Component{
    render(){
        return(
            <React.Fragment>
                <h1>Hello React</h1>
            </React.Fragment>
        )
    }
}
ReactDom.render(<App/>, document.querySelector('#root'));