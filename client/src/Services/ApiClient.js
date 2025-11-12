import axios from 'axios';

const ApiClient = axios.create({
  //baseURL: 'http://ec2-13-233-163-55.ap-south-1.compute.amazonaws.com:4500/api',
  //baseURL: 'http://localhost:4500/api',
  baseURL:'https://clouddigitalhub.com/api'
});

export default ApiClient;
