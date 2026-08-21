# Database Design

The platform uses PostgreSQL for persistent data storage and Prisma as the ORM.

## ER Diagram (Conceptual)

```mermaid
erDiagram
    USERS {
        string id PK
        string email
        string password_hash
        string name
        string target_role
        string experience_level
    }
    RESUMES {
        string id PK
        string user_id FK
        jsonb parsed_data
    }
    INTERVIEWS {
        string id PK
        string user_id FK
        string role
        string difficulty
        string status
        timestamp start_time
        timestamp end_time
    }
    QUESTIONS {
        string id PK
        string interview_id FK
        string content
        string topic
        int order
    }
    ANSWERS {
        string id PK
        string question_id FK
        string transcript
        string audio_url
    }
    EVALUATIONS {
        string id PK
        string answer_id FK
        int score
        jsonb feedback
    }
    
    USERS ||--o{ RESUMES : has
    USERS ||--o{ INTERVIEWS : conducts
    INTERVIEWS ||--o{ QUESTIONS : contains
    QUESTIONS ||--o| ANSWERS : has
    ANSWERS ||--o| EVALUATIONS : receives
```

## Tables & Indexes

### users
- **Primary Key**: `id`
- **Indexes**: `email` (Unique) - *Beneficial for fast login lookups.*

### interviews
- **Primary Key**: `id`
- **Foreign Key**: `user_id`
- **Indexes**: `user_id` - *Beneficial for fetching a user's interview history.*

### questions
- **Primary Key**: `id`
- **Foreign Key**: `interview_id`
- **Indexes**: `interview_id` - *Beneficial for reconstructing an interview transcript.*

### evaluations
- **Primary Key**: `id`
- **Foreign Key**: `answer_id`
