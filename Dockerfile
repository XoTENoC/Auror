#########################
# Development Container #
#########################

# Defining the base image
FROM node:22-bullseye as dev

# Setting the variables for development
ARG NODE_ENV=development
ENV NODE_ENV $NODE_ENV

# Define the application location
RUN mkdir /opt/app && chown node:node /opt/app
WORKDIR /opt/app

# Install the dependencies in a non-default location to avoid clashing
USER node
COPY auror-app/package.json auror-app/package-lock.json* ./
RUN npm ci --legacy-peer-deps 
RUN npm cache clean --force
ENV PATH /opt/app/node_modules/.bin:$PATH

# Exposing the web & debug ports for the application
ARG PORT=3000
ARG HOST=0
ENV PORT $PORT
ENV HOST=$HOST
EXPOSE $PORT 9229 9230

# Run the application
WORKDIR /opt/app
CMD [ "npm", "run", "dev", "--", "--host", "0.0.0.0" ]

###############
# Build Phase #
###############

# Use the development image as a base
FROM dev as build

# Reset the environment for production
ARG NODE_ENV=production
ENV NODE_ENV $NODE_ENV

# Run the build command
WORKDIR /opt/app
COPY --chown=node:node auror-app/ .
USER node
RUN npm run build

########################
# Production container #
########################

# Define the base image
FROM node:22-bullseye as prod

# Copy the entire built application from the build container
WORKDIR /opt/app
COPY --from=build /opt/app/.output /opt/app/.output
COPY --from=build /opt/app/package.json ./

# Exposing the web ports for the application
ARG PORT=3000
ARG HOST=0
ENV PORT $PORT
ENV HOST=$HOST
EXPOSE $PORT

# Run the production application
WORKDIR /opt/app
CMD ["node", ".output/server/index.mjs"]
