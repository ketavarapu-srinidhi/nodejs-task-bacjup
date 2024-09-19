1. Install dependencies

```
npm i
```

2. Start docker

```
docker-compose up -d
```

3. Run tests:
```
npm test
```

4. Stop container

```
docker-compose down -v
```

5. Remove volumes

```
docker volume postgres-data
```