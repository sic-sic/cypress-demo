FROM node:18-bullseye-slim
RUN apt-get update &&  \
    apt-get install -y libgtk2.0-0 libgtk-3-0 libgbm-dev libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth xvfb
COPY . app
WORKDIR app
RUN npm install
CMD npm run cypress:run