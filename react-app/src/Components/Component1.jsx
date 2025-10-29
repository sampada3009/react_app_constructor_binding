import {Component} from "react";
export class Component1 extends Component{
    greetingmsg="hello good evening lets go for coffee"
    handlemsg(){
        this.greetingmsg="i had beer,i wont come"
    }
    render(){
       
        return(
       <>
       <p>hi</p>
       <h3>{this.greetingmsg}</h3>
       <button onClick={this.handlemsg}>click</button>
         </>
        )

        
    }
   

}