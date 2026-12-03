# Core System Design Document

## 1. User Stories

1. As a user, I want to register an account so that I can access the platform.
2. As a user, I want to log in securely so that I can access my account.
3. As a user, I want to create a community so that people with similar interests can connect.
4. As a user, I want to view all communities so that I can discover groups that interest me.
5. As a user, I want to search communities by name so that I can quickly find a specific community.
6. As a user, I want to view community details so that I can understand its purpose.
7. As a community administrator, I want to manage my community so that it remains organized.
8. As a user, I want to join a community so that I can participate in discussions.

## 2. Roles

### Level 1: Regular User

- Register and log in.
- Browse available communities.
- Search for communities.
- View community details.
- Join communities.
- Participate in community activities.

### Level 2: Administrator

- Manage community information.
- Create and organize communities.
- Manage community membership.
- Maintain community guidelines.
- Moderate community activities.

## 3. Entities

### 1. User
- id
- name
- email
- password
- role
- createdAt

### 2. Community
- id
- name
- description
- type
- createdAt

### 3. Membership
- id
- userId
- communityId
- joinedAt

### 4. Post
- id
- userId
- communityId
- content
- createdAt

### 5. Comment
- id
- postId
- userId
- content
- createdAt

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Register a user |
| POST | /api/auth/login | Log in |
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve one community |
| POST | /api/communities | Create a community |
| POST | /api/communities/:id/join | Join a community |
| GET | /api/communities/:id/members | List community members |
| POST | /api/communities/:id/posts | Create a post |
| GET | /api/communities/:id/posts | Retrieve community posts |
| POST | /api/posts/:id/comments | Add a comment |
