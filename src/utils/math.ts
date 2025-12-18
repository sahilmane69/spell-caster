
export const degToRad = (value: number) => {
     return (value * Math.PI) / 180
}

export const simplelerp = (start: number, end: number, amount: number) => {
     return start + amount * (end - start)
}

export const randomFromArray = (arr: any[]) => {
     if (!arr || !arr.length) return null
     return arr[Math.floor(Math.random() * arr.length)]
}

export type Vector3Like = { x: number; y: number; z: number }

export const vector = {
     lerpVectors: (start: Vector3Like, end: Vector3Like, amount: number) => {
          return {
               x: start.x + (end.x - start.x) * amount,
               y: start.y + (end.y - start.y) * amount,
               z: start.z + (end.z - start.z) * amount,
          }
     },

     multiplyScalar: (vector: Vector3Like, amount: number) => {
          return {
               x: vector.x * amount,
               y: vector.y * amount,
               z: vector.z * amount,
          }
     },

     divideScalar: (vector: Vector3Like, amount: number) => {
          // avoid division by zero
          if (amount === 0) return { x: 0, y: 0, z: 0 }
          return {
               x: vector.x / amount,
               y: vector.y / amount,
               z: vector.z / amount
          }
     },

     add: (a: Vector3Like, b: Vector3Like) => {
          return {
               x: a.x + b.x,
               y: a.y + b.y,
               z: a.z + b.z,
          }
     },

     length: (vector: Vector3Like) => {
          return Math.sqrt(vector.x * vector.x + vector.y * vector.y + vector.z * vector.z)
     },

     normalize: (v: Vector3Like) => {
          const length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z)
          if (length === 0) return { x: 0, y: 0, z: 0 }
          return {
               x: v.x / length,
               y: v.y / length,
               z: v.z / length,
          }
     },

     clamp: (v: Vector3Like, min: Vector3Like, max: Vector3Like) => {
          return {
               x: Math.max(min.x, Math.min(max.x, v.x)),
               y: Math.max(min.y, Math.min(max.y, v.y)),
               z: Math.max(min.z, Math.min(max.z, v.z))
          }
     },

     clampLength: (v: Vector3Like, min: number, max: number) => {
          const l = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z)
          if (l === 0) return { x: 0, y: 0, z: 0 }
          const divided = { x: v.x / l, y: v.y / l, z: v.z / l }
          const newLength = Math.max(min, Math.min(max, l))
          return {
               x: divided.x * newLength,
               y: divided.y * newLength,
               z: divided.z * newLength
          }
     }
}

export const math = {
     degToRad
}
