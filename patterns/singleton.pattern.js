// Singleton Pattern triển khai thuật toán Round-Robin trong kiến trúc load balancing

class RoundRobin {
  constructor() {
    if(RoundRobin.instance){
      return RoundRobin.instance
    }
    RoundRobin.instance = this
    this.servers = [];
    this.index = 0;
  }

  // add server
  addServer(server) {
    this.servers.push(server);
  }

  // get next server
  getNextServer() {
    if (!this.servers.length) {
      throw new Error("No server available");
    }

    const server = this.servers[this.index];

    // modulus
    this.index = (this.index + 1) % this.servers.length;
    return server;
  }
}

const loadBalancer1 = new RoundRobin();
const loadBalancer2 = new RoundRobin();

console.log('load',loadBalancer1 === loadBalancer2)

loadBalancer1.addServer('Server 01')
loadBalancer1.addServer('Server 02')
loadBalancer1.addServer('Server 03')


console.log(loadBalancer1.getNextServer())
console.log(loadBalancer1.getNextServer())
console.log(loadBalancer1.getNextServer())
console.log(loadBalancer1.getNextServer())
console.log(loadBalancer1.getNextServer())
console.log(loadBalancer1.getNextServer())