FROM node:18-alpine
WORKDIR /usr/src/app

# Dependencies install karne ke liye
COPY package*.json ./
RUN npm install --only=production

# Baaki saara server ka code copy karne ke liye
COPY . .

# Agar aapka Express server kisi aur port par chalta hai (jaise 3000), toh use yahan likho
EXPOSE 3000

CMD ["node", "index.js"]