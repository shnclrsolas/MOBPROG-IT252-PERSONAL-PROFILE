import {Component} from 'react';
export default class Badge extends Component {render(){return <span className="badge">★ {this.props.children} ★</span>;}}
