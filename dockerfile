# --- NODE ---
FROM node:25-alpine

# --- BUN ---
#FROM oven/bun:1-alpine


WORKDIR /app

COPY package.json /

RUN npm install

COPY . /

RUN npm run build

EXPOSE 3000

CMD [ "npm", "start" ]

# Construir la imagen: " docker build -t my-dashboard . "
# Correr la imagen: " docker container run -p 3000:3000 my-dashboard "