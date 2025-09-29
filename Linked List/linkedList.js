function Node(value) {
  this.value = value;
  this.next = null;
}

function LinkedList() {
  this.head = null;
}

LinkedList.prototype.push = function(value) {
  const newNode = new Node(value);

  if (!this.head) {
    this.head = newNode;
    return;
  }

  let current = this.head;
  while (current.next) {
    current = current.next;
  }
  current.next = newNode;
};

LinkedList.prototype.pop = function() {
  if (!this.head) return null;

  if (!this.head.next) {
    const value = this.head.value;
    this.head = null;
    return value;
  }

  let current = this.head;
  while (current.next.next) {
    current = current.next;
  }

  const value = current.next.value;
  current.next = null;
  return value;
};


LinkedList.prototype.print = function() {
  let result = [];
  let current = this.head;

  while (current) {
    result.push(current.value);
    current = current.next;
  }

  console.log(result.join(" "));
};

const list = new LinkedList();
list.push(10);
list.push(20);
list.push(30);
list.print(); 
console.log(list.pop());
list.print();