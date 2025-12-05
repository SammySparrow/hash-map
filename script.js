class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.next = null;
  }
}

class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity);
    this.len = 0;
  }

  hash(key) {
    let hashCode = 0;
    const prime = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (prime * (hashCode + key.charCodeAt(i))) % this.capacity;
    }
    return hashCode;
  }

  set(key, value) {
    let n = new Node(key, value);
    let h = this.hash(key);

    if (this.buckets[h] === undefined) {
      this.buckets[h] = n;
      this.len += 1;
      return;
    } else if (this.buckets[h].key === key) {
      this.buckets[h].value = value;
      return;
    }

    let current = this.buckets[h];
    while (current.next !== null) {
      if (current.key === key) {
        current.value = value;
        return;
      }
      current = current.next;
    }
    current.next = n;
    this.len += 1;
    if (this.len >= this.capacity * this.loadFactor) {
      this.increaseCapacity();
    }
  }

  find(key) {
    let h = this.hash(key);

    if (this.buckets[h] === undefined) {
      return null;
    } else if (this.buckets[h].key === key) {
      return this.buckets[h];
    }

    let current = this.buckets[h];
    while (current !== null) {
      if (current.key === key) {
        return current;
      }
      current = current.next;
    }

    return null;
  }

  get(key) {
    let i = this.find(key);
    if (i === null) {
      return null;
    }
    return i.value;
  }

  has(key) {
    let i = this.find(key);
    if (i === null) {
      return false;
    }
    return true;
  }

  remove(key) {
    let h = this.hash(key);

    if (this.buckets[h] === undefined) {
      return false;
    } else if (this.buckets[h].next === null) {
      this.buckets[h] = undefined;
      this.len -= 1;
      return true;
    } else if (this.buckets[h].key === key) {
      this.buckets[h] = this.buckets[h].next;
      this.len -= 1;
      return true;
    }

    let current = this.buckets[h];
    while (current !== null) {
      if (current.next.key === key) {
        current.next = current.next.next;
        this.len -= 1;
        return true;
      }
      current = current.next;
    }
    return false;
  }

  clear() {
    this.buckets = new Array(this.capacity);
    this.len = 0;
  }

  values() {
    let arr = new Array();
    for (let i of this.buckets) {
      if (i !== undefined && i.next === null) {
        arr.push(i.value);
      } else if (i !== undefined && i.next !== null) {
        let current = i;
        while (current !== null) {
          arr.push(current.value);
          current = current.next;
        }
      }
    }
    return arr;
  }

  keys() {
    let arr = new Array();
    for (let i of this.buckets) {
      if (i !== undefined && i.next === null) {
        arr.push(i.key);
      } else if (i !== undefined && i.next !== null) {
        let current = i;
        while (current !== null) {
          arr.push(current.key);
          current = current.next;
        }
      }
    }
    return arr;
  }

  entries() {
    let arr = new Array();
    for (let i of this.buckets) {
      if (i !== undefined && i.next === null) {
        arr.push([i.key, i.value]);
      } else if (i !== undefined && i.next !== null) {
        let current = i;
        while (current !== null) {
          arr.push([current.key, current.value]);
          current = current.next;
        }
      }
    }
    return arr;
  }

  increaseCapacity() {
    let oldBuckets = this.entries();
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.len = 0;

    for (let i of oldBuckets) {
      this.set(i[0], i[1]);
    }
  }
}
