const totalFloors = 10;
const roomsPerFloor = 10;
let rooms = []; // stores availability

// Initialize rooms
function initRooms() {
  rooms = [];
  for (let f = 1; f <= totalFloors; f++) {
    let floorRooms = [];
    let count = (f === 10) ? 7 : roomsPerFloor;
    for (let r = 1; r <= count; r++) {
      let roomNo = f * 100 + r;
      floorRooms.push({ number: roomNo, occupied: false });
    }
    rooms.push(floorRooms);
  }
  renderRooms();
}

// Render hotel grid
function renderRooms() {
  const grid = document.getElementById("hotelGrid");
  grid.innerHTML = "";
  rooms.forEach(floor => {
    floor.forEach(room => {
      const div = document.createElement("div");
      div.className = "room" + (room.occupied ? " occupied" : "");
      div.innerText = room.number;
      grid.appendChild(div);
    });
  });
}

// Booking Algorithm (basic: same floor priority)
function bookRooms() {
  let n = parseInt(document.getElementById("numRooms").value);
  if (!n || n < 1 || n > 5) {
    alert("Enter between 1 and 5 rooms");
    return;
  }

  // Try each floor for enough free rooms
  for (let f = 0; f < rooms.length; f++) {
    let free = rooms[f].filter(r => !r.occupied);
    if (free.length >= n) {
      for (let i = 0; i < n; i++) {
        free[i].occupied = true;
      }
      renderRooms();
      return;
    }
  }

  alert("Not enough rooms available together!");
}

// Reset all bookings
function resetBooking() {
  initRooms();
}

// Random occupancy
function randomOccupancy() {
  rooms.forEach(floor => {
    floor.forEach(room => {
      room.occupied = Math.random() < 0.3; // 30% random fill
    });
  });
  renderRooms();
}

initRooms();
