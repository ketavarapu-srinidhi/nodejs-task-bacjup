1. Install dependencies

```
rm -rf node_modules && npm i
```

2. Start docker

```
docker-compose up -d
```

3. Run tests:
```
npm test
```

4. Stop & remove container

```
docker-compose down -v
```