# Expanders 360


## Setup

Just clone the repo and run  

```bash
docker-compose up -d
```
now run this command to check if everything is okay (you have to wait for like 30 seconds for the server to finish seeding)
```bash
curl 'http://localhost:3000/health'  # should return {status: "UP"}
```

## API list
* GET /health: returns an object to indicate the state of the server

* GET /sign-in: returns an access token

* GET /research?projectId=:projectid&tag=:tag&text=:text: filters the documents based on the params

* POST /research: inserts a new research document

* GET /analytics/top-vendors: gets the top vendors  

* GET /projects/:id/matches/rebuild: inserts into matches table the vendors who satisfy the conditions

## Schema Diagram
![diagram]([http://url/to/img.png](https://github.com/benHassan98/expanders-360/blob/main/schema-diagram.png))
## Deployment Link


