# Notes from Tristan

I didn't push the node module for obvious reasons.

but I dumped the dependencies names with : 
```bash
ls node_modules > deps
```

## How did I get the source code ? 

```bash
docker run  -it docker.io/dopolytech/meowsik-backend /bin/sh
docker ps
mkdir source
docker cp 3aa431186ede:/app ./source
```
