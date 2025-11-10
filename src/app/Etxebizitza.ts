export interface Etxebizitza {
  "id": "string",
  "name": "string",
  "location": {
    "city": "string",
    "address": "string",
    "lat": "number",
    "long": "number"
  },
  "propertyType" : "Enum" ,
  "isForSale": "boolean",
  "salePrice":  "number",
  "isForRent": "boolean",
  "rentPrice":  "number",
  "picture": "base64"
}
