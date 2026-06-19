class Socket {
  constructor() {
    this.devices = [];
  }

  addDevices(devide) {
    this.devices.push(devide);
  }

  // connect to devices
  activate() {
    console.log("Connect to Socket");
    this.devices.forEach(device => device.connect())
  }
}


class TiVi {
  connect(){
    console.log('Tivi connected')
  }
}

class Fan {
  connect(){
    console.log('Fan connected')
  }
}

const socket = new Socket()
socket.addDevices(new TiVi())
socket.addDevices(new Fan())

socket.activate()