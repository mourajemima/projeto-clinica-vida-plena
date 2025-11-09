# 🏥 Clínica Vida Plena

Sistema web Corporativo desenvolvido em **Java (Spring Boot)** com integração **MySQL**, **JasperReports** e **HTML/CSS/JS**, que tem como objetivo gerenciar consultas médicas, pacientes e médicos, além de permitir a geração de relatórios em PDF.

O sistema possui autenticação por perfis de acesso (**Admin** e **User**), dashboards distintos e persistência de dados com **Spring Data JPA**.

---

## 🚀 Tecnologias Utilizadas

### 🔧 Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- MySQL
- Lombok
- JasperReports (para relatórios PDF)

### 💻 Frontend
- HTML5
- CSS3
- JavaScript

---

## ⚙️ Configuração do Ambiente

### 1️⃣ Requisitos
Antes de iniciar, verifique se você possui instalados:
- **Java 21**
- **Maven 3.8+**
- **MySQL 8.0+**
- **IDE** (IntelliJ, Eclipse ou VS Code)

---

### 2️⃣ Banco de Dados MySQL
Crie um banco de dados para o sistema:

```sql
CREATE DATABASE clinica_vida_plena;
```

---

### 3️⃣ Configure as credenciais no application.properties
```properties
spring.datasource.url=url_do_banco
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
spring.main.allow-bean-definition-overriding=true
```

---

## ▶️ Executando o projeto

### 🏗️ Backend
Na raiz no projeto, execute o comando: 
```bash
mvn spring-boot:run
```
O servidor iniciará em:
```bash
http://localhost:8080
```

---

### 🌐 Frontend
Para acessar o sistema basta abrir no navegador:
```bash
http://localhost:8080/index.html
```

---

## ⚙️ Funcionalidades do Sistema

### 👩‍⚕️ Módulo Administrador (Admin)
- **Gerenciamento de Médicos:** cadastro, listagem de médicos.
- **Gerenciamento de Pacientes:** cadastro, listagem de pacientes.
- **Gerenciamento de Consultas:** criação e listagem de consultas médicas.
- **Geração de Relatórios:** exportação de relatórios em **PDF** com dados das consultas utilizando **JasperReports**.
- **Painel de Controle:** acesso a um dashboard exclusivo com atalhos para os principais módulos do sistema.

### 👨‍🦱 Módulo Usuário (User)
- **Visualização de Consultas:** o usuário pode acessar seu painel e visualizar consultas cadastradas.

### 🧾 Relatórios em PDF
- Relatórios gerados com **JasperReports** contendo informações completas sobre as consultas.
- Exportação direta para visualização no navegador.

---

## 👩‍💻 Autores

| Nome | Função                             | 
|------|------------------------------------|
| **Jemima Moura** | Estudante de Sistemas para Internet |

> Projeto desenvolvido como parte das atividades acadêmicas do curso **Sistemas para Internet - UERN**, com o objetivo de aplicar conceitos de desenvolvimento web corporativo em **Java** e **Spring Boot**.




