# Docker Implementation Plan

## 1. Project Objective

The objective of this project is to containerize a Node.js Todo application using Docker.

The complete process is:

```text
Application
    ↓
Dockerfile
    ↓
Docker Image
    ↓
Docker Container
    ↓
Test Application
    ↓
Docker Hub
    ↓
Push Image
```

---

# 2. Open the Project Directory

Open Git Bash or PowerShell and go to the Docker project folder.

```bash
cd ~/OneDrive/Desktop/MERN/docker
```

Check the current directory:

```bash
pwd
```

List all files:

```bash
ls -la
```

---

# 3. Check Docker Installation

Check Docker version:

```bash
docker --version
```

Check Docker information:

```bash
docker info
```

Check Docker Compose:

```bash
docker compose version
```

---

# 4. Check Project Files

The project should contain files similar to:

```text
Docker/
├── Dockerfile
├── .dockerignore
├── package.json
├── package-lock.json
├── server.js
└── implementation_plan.md
```

Check files:

```bash
ls -la
```

---

# 5. Check Dockerfile

Display the Dockerfile:

```bash
cat Dockerfile
```

Example Dockerfile:

```dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

---

# 6. Create .dockerignore

Create the file:

```bash
touch .dockerignore
```

Open it:

```bash
code .dockerignore
```

Recommended contents:

```text
node_modules
npm-debug.log
.git
.gitignore
Dockerfile
README.md
.env
```

Check it:

```bash
cat .dockerignore
```

---

# 7. Build the Docker Image

Build the image:

```bash
docker build -t todo-docker-app .
```

Explanation:

```text
docker build = create a Docker image

-t = give the image a name

todo-docker-app = image name

. = use the current directory as the build context
```

---

# 8. Check Docker Images

List all images:

```bash
docker images
```

Or:

```bash
docker image ls
```

Find the Todo image:

```bash
docker images todo-docker-app
```

---

# 9. Inspect the Docker Image

Inspect the image:

```bash
docker image inspect todo-docker-app
```

Check image history:

```bash
docker history todo-docker-app
```

---

# 10. Run the Docker Container

Create and start the container:

```bash
docker run -d -p 5000:5000 --name todo-container todo-docker-app
```

Explanation:

```text
docker run
    → creates and starts a container

-d
    → runs the container in the background

-p 5000:5000
    → maps host port 5000 to container port 5000

--name todo-container
    → gives the container the name todo-container

todo-docker-app
    → Docker image used to create the container
```

---

# 11. Check Running Containers

List running containers:

```bash
docker ps
```

List all containers:

```bash
docker ps -a
```

---

# 12. Check Container Logs

View logs:

```bash
docker logs todo-container
```

Follow logs continuously:

```bash
docker logs -f todo-container
```

Press:

```text
CTRL + C
```

to stop following the logs.

---

# 13. Inspect the Container

Inspect the container:

```bash
docker inspect todo-container
```

Check the container processes:

```bash
docker top todo-container
```

Check resource usage:

```bash
docker stats todo-container
```

---

# 14. Test the Application

Open the application in a browser:

```text
http://localhost:5000
```

You can also test using curl:

```bash
curl http://localhost:5000
```

If the application has a Todo API:

```bash
curl http://localhost:5000/todos
```

---

# 15. Check Port Mapping

Run:

```bash
docker port todo-container
```

Expected output will be similar to:

```text
5000/tcp -> 0.0.0.0:5000
```

---

# 16. Enter the Running Container

Open a shell inside the container:

```bash
docker exec -it todo-container sh
```

Check the application directory:

```bash
ls
```

Check the current directory:

```bash
pwd
```

Check Node.js:

```bash
node --version
```

Check npm:

```bash
npm --version
```

Exit the container:

```bash
exit
```

---

# 17. Stop the Container

Stop the container:

```bash
docker stop todo-container
```

Check:

```bash
docker ps
```

Check all containers:

```bash
docker ps -a
```

---

# 18. Start the Existing Container Again

Start:

```bash
docker start todo-container
```

Check:

```bash
docker ps
```

---

# 19. Restart the Container

Restart:

```bash
docker restart todo-container
```

Check logs:

```bash
docker logs todo-container
```

---

# 20. Remove the Container

First stop it:

```bash
docker stop todo-container
```

Remove it:

```bash
docker rm todo-container
```

Check:

```bash
docker ps -a
```

---

# 21. Run the Container Again

After removing the old container:

```bash
docker run -d -p 5000:5000 --name todo-container todo-docker-app
```

Check:

```bash
docker ps
```

---

# 22. Docker Hub Login

Login to Docker Hub:

```bash
docker login
```

Enter your Docker Hub username and password/access token when requested.

Check login status:

```bash
docker info
```

---

# 23. Tag the Docker Image

Replace `YOUR_DOCKERHUB_USERNAME` with your actual Docker Hub username.

```bash
docker tag todo-docker-app YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

Example:

```bash
docker tag todo-docker-app nitinkumar/todo-docker-app:latest
```

Check images:

```bash
docker images
```

You should now see:

```text
todo-docker-app
YOUR_DOCKERHUB_USERNAME/todo-docker-app
```

---

# 24. Push Image to Docker Hub

Push the image:

```bash
docker push YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

Example:

```bash
docker push nitinkumar/todo-docker-app:latest
```

After successful push, the image will be available in your Docker Hub repository.

---

# 25. Pull Image from Docker Hub

On another computer or server, login:

```bash
docker login
```

Pull the image:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

Example:

```bash
docker pull nitinkumar/todo-docker-app:latest
```

Check the downloaded image:

```bash
docker images
```

---

# 26. Create Container from Docker Hub Image

Run:

```bash
docker run -d -p 5000:5000 --name todo-container YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

Example:

```bash
docker run -d -p 5000:5000 --name todo-container nitinkumar/todo-docker-app:latest
```

Check:

```bash
docker ps
```

Test:

```text
http://localhost:5000
```

---

# 27. Stop and Remove Container

Stop:

```bash
docker stop todo-container
```

Remove:

```bash
docker rm todo-container
```

---

# 28. Remove Docker Image

List images:

```bash
docker images
```

Remove the local image:

```bash
docker rmi todo-docker-app
```

If Docker says the image is being used by a container, remove the container first.

---

# 29. Force Remove Image

Only if necessary:

```bash
docker rmi -f todo-docker-app
```

---

# 30. Remove Unused Docker Resources

Remove stopped containers:

```bash
docker container prune
```

Remove unused images:

```bash
docker image prune
```

Remove unused Docker resources:

```bash
docker system prune
```

For a more aggressive cleanup:

```bash
docker system prune -a
```

Use the last command carefully because it can remove unused images and other resources.

---

# 31. Complete Docker Workflow

The complete basic workflow is:

```bash
cd ~/OneDrive/Desktop/MERN/docker

docker --version

ls -la

docker build -t todo-docker-app .

docker images

docker run -d -p 5000:5000 --name todo-container todo-docker-app

docker ps

docker logs todo-container

curl http://localhost:5000
```

---

# 32. Docker Hub Workflow

```bash
docker login

docker tag todo-docker-app YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest

docker push YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

On another system:

```bash
docker login

docker pull YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest

docker run -d -p 5000:5000 --name todo-container YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest

docker ps
```

---

# 33. Important Docker Commands Summary

## Images

```bash
docker images
docker image ls
docker image inspect todo-docker-app
docker history todo-docker-app
docker rmi todo-docker-app
```

## Containers

```bash
docker ps
docker ps -a
docker start todo-container
docker stop todo-container
docker restart todo-container
docker rm todo-container
```

## Logs

```bash
docker logs todo-container
docker logs -f todo-container
```

## Container Access

```bash
docker exec -it todo-container sh
```

## Build

```bash
docker build -t todo-docker-app .
```

## Run

```bash
docker run -d -p 5000:5000 --name todo-container todo-docker-app
```

## Docker Hub

```bash
docker login
docker tag todo-docker-app YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
docker push YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
docker pull YOUR_DOCKERHUB_USERNAME/todo-docker-app:latest
```

---

# 34. Final Project Flow

```text
1. Write application
        ↓
2. Create Dockerfile
        ↓
3. Create .dockerignore
        ↓
4. Build Docker Image
        ↓
   docker build
        ↓
5. Check Image
        ↓
   docker images
        ↓
6. Create Container
        ↓
   docker run
        ↓
7. Check Container
        ↓
   docker ps
        ↓
8. Check Logs
        ↓
   docker logs
        ↓
9. Test Application
        ↓
   localhost:5000
        ↓
10. Login to Docker Hub
        ↓
   docker login
        ↓
11. Tag Image
        ↓
   docker tag
        ↓
12. Push Image
        ↓
   docker push
        ↓
13. Pull Image on another system
        ↓
   docker pull
        ↓
14. Create Container
        ↓
   docker run
```

# 35. Project Completion

The Docker implementation is considered successful when:

```text
✓ Dockerfile is created
✓ Docker image is built
✓ Docker image is visible using docker images
✓ Container is created
✓ Container is running using docker ps
✓ Application works on localhost:5000
✓ Container logs show no critical errors
✓ Image is tagged with Docker Hub username
✓ Image is pushed to Docker Hub
✓ Image can be pulled from Docker Hub
✓ A new container can be created from the Docker Hub image
```
