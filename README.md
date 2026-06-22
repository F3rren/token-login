# token-login

API REST di esempio con **Spring Boot 3** che implementa:

- **Login con token JWT** (stateless, firma HMAC-SHA256)
- **Hashing delle password con BCrypt** (mai salvate in chiaro)
- **Permessi / RBAC**: ruoli (`ROLE_USER`, `ROLE_ADMIN`) con permessi granulari
- **Registrazione** utente con validazione dei dati
- Gestione centralizzata degli errori (risposte JSON coerenti)

## Stack

| Componente | Tecnologia |
|------------|------------|
| Linguaggio | Java 17 |
| Build | Maven |
| Framework | Spring Boot 3.3 (Web, Security, Data JPA, Validation) |
| Token | JJWT 0.12 |
| Database | PostgreSQL (H2 in-memory nei test) |

## Avvio rapido

### 1. Avvia PostgreSQL

Con Docker (consigliato):

```bash
docker compose up -d
```

Oppure usa un PostgreSQL gia' installato creando un database `tokenlogin`.
Le credenziali si configurano in `src/main/resources/application.yml` o via
variabili d'ambiente: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`.

### 2. Avvia l'applicazione

```bash
mvn spring-boot:run
```

L'app parte su `http://localhost:8080`. All'avvio vengono creati due utenti di
esempio (**solo per sviluppo**):

| Username | Password | Ruoli |
|----------|----------|-------|
| `admin`  | `admin123` | ROLE_ADMIN, ROLE_USER |
| `user`   | `user123`  | ROLE_USER |

## Endpoint

| Metodo | Path | Accesso |
|--------|------|---------|
| POST | `/api/auth/register` | pubblico |
| POST | `/api/auth/login` | pubblico |
| GET  | `/api/users/me` | qualsiasi utente autenticato |
| GET  | `/api/users` | solo `ROLE_ADMIN` |
| DELETE | `/api/users/{id}` | solo permesso `USER_DELETE` |

## Esempi (curl)

Registrazione:

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"mario","email":"mario@example.com","password":"password123"}'
```

Login (restituisce il token):

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Chiamata autenticata (usa il token ricevuto):

```bash
TOKEN="<incolla-qui-il-token>"
curl http://localhost:8080/api/users/me \
  -H "Authorization: Bearer $TOKEN"
```

Endpoint riservato agli admin:

```bash
curl http://localhost:8080/api/users \
  -H "Authorization: Bearer $TOKEN"
```

## Test

```bash
mvn test
```

I test usano un database **H2 in-memory**, quindi non serve PostgreSQL.

## Struttura del progetto

```
src/main/java/com/example/tokenlogin
├── config/           # SecurityConfig, DataInitializer (seed)
├── controller/       # AuthController, UserController
├── dto/              # record di richiesta/risposta
├── exception/        # eccezioni + GlobalExceptionHandler
├── model/            # entita' JPA: User, Role, Permission
├── repository/       # Spring Data JPA
├── security/         # JwtService, JwtAuthenticationFilter, UserDetailsService
└── service/          # AuthService, UserService
```

## Note di sicurezza per la produzione

- Imposta `JWT_SECRET` con un valore casuale lungo (>= 32 byte) via variabile d'ambiente.
- Rimuovi o disabilita gli utenti di esempio creati in `DataInitializer`.
- Sostituisci `ddl-auto: update` con migrazioni gestite (Flyway / Liquibase).
- Servi l'API solo via HTTPS.
