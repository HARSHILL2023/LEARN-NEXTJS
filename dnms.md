# DBMS — Complete Theory Revision Notes

> **Subject:** Database Management Systems  
> **Purpose:** Complete theory revision for examination  
> **Language:** Simple English  
> **Focus:** Definitions, concepts, diagrams, differences, advantages, disadvantages and important examples.

---

# Table of Contents

## Part 1 — DBMS Fundamentals
1. Introduction to DBMS
2. Client-Server Architecture
3. ER Model
4. Relational Database Model and Database Design
5. ER Model to Relational Tables

## Part 2 — SQL
6. Introduction to SQL
7. SQL Categories
8. SQL Clauses
9. SQL String Functions
10. SQL Joins
11. SQL Set Operations
12. SQL Subqueries
13. SQL Views

## Part 3 — Database Design and Transactions
14. Normalization
15. ACID Properties
16. Atomicity, Durability and Recovery Mechanisms

## Part 4 — Database Performance and Concurrency
17. Indexing
18. Query Processing and Query Optimization
19. Concurrency Control
20. Lock-Based Concurrency Control
21. Database Clustering
22. Partitioning and Sharding
23. Database Scaling Patterns

## Part 5 — PostgreSQL
24. Introduction to PostgreSQL
25. PostgreSQL Basics and Data Types
26. PostgreSQL Constraints, Identity and UUID
27. SQL Features and PostgreSQL-Specific Features
28. PostgreSQL Date and Time
29. Common Table Expressions (CTE)
30. Stored Procedures and Functions
31. Window Functions
32. Connecting PostgreSQL with Node.js — Important Concepts

## Part 6 — Microservices
33. Monolithic Architecture vs Microservices
34. Microservices Setup and Architecture
35. Microservices Implementation and Service Communication
36. First Microservice
37. RabbitMQ and Asynchronous Communication

---

# PART 1 — DBMS FUNDAMENTALS

# Chapter 1 — Introduction to DBMS

## 1.1 Data and Information

**Data:** Raw facts and figures that have not been processed.

Example: `85, 90, 75`

**Information:** Processed and organized data that has meaning.

Example: The average marks of a student are 83.33.

## 1.2 Database

A database is an organized collection of related data that can be easily stored, accessed, managed and updated.

**Example:** A college database stores student details, courses, departments, attendance and marks.

## 1.3 DBMS

A Database Management System (DBMS) is software used to create, store, manage, retrieve and manipulate data in a database.

Examples:
- MySQL
- PostgreSQL
- Oracle Database
- Microsoft SQL Server
- MongoDB

## 1.4 Main Functions of DBMS

1. **Data Storage:** Stores data in an organized way.
2. **Data Retrieval:** Retrieves required information.
3. **Data Modification:** Allows insertion, updating and deletion.
4. **Security:** Controls who can access data.
5. **Backup and Recovery:** Helps restore data after failures.
6. **Concurrency Control:** Manages multiple users accessing data.
7. **Integrity:** Maintains accurate and valid data.
8. **Transaction Management:** Ensures reliable database operations.

## 1.5 Characteristics of DBMS

- Reduces unnecessary data duplication.
- Provides data security.
- Supports multiple users.
- Maintains data consistency.
- Provides backup and recovery.
- Supports data sharing.
- Provides data independence.

## 1.6 Advantages of DBMS

- Reduces data redundancy.
- Improves data consistency.
- Provides better security.
- Makes data sharing easier.
- Provides backup and recovery.
- Supports concurrent access.
- Makes data management easier.

## 1.7 Disadvantages of DBMS

- Installation and maintenance costs.
- Requires technical knowledge.
- Can require powerful hardware.
- Complex database systems need administration.
- Database failure can affect many users.

## 1.8 File System vs DBMS

| File System | DBMS |
|---|---|
| Stores data in separate files | Stores data in an organized database |
| More data duplication | Reduces data duplication |
| Limited security | Better access control |
| Difficult data sharing | Easier data sharing |
| Backup may be manual | Provides backup and recovery features |
| Limited concurrency control | Supports concurrent users |
| Difficult to maintain consistency | Provides integrity constraints |

## 1.9 Important DBMS Terms

- **Database Administrator (DBA):** Person responsible for managing and maintaining the database.
- **Metadata:** Data about data, such as table names, column names and data types.
- **Data Redundancy:** Unnecessary duplication of data.
- **Data Integrity:** Accuracy and correctness of stored data.
- **Data Independence:** Ability to change database structure at one level without unnecessarily affecting another level.

---

# Chapter 2 — Client-Server Architecture

## 2.1 What is Client-Server Architecture?

Client-server architecture is a computing model in which a client sends requests and a server processes those requests and provides responses.

**Example:** A browser requests student information from a backend server, and the server retrieves it from a database.

## 2.2 Client

A client is an application or device that sends requests to a server.

Examples:
- Web browser
- Mobile application
- Desktop application

## 2.3 Server

A server is a computer or software application that receives client requests, processes them and sends responses.

Examples:
- Web server
- Application server
- Database server

## 2.4 Types of Client-Server Architecture

### A. 1-Tier Architecture

In 1-tier architecture, the user interface, application logic and database are present on the same system.

```text
+-----------------------------+
|        Single System        |
|                             |
|     User Interface          |
|     Application Logic       |
|     Database                |
|                             |
+-----------------------------+
```

**Advantages:**
- Simple architecture.
- Easy to develop for small applications.
- No network communication required.

**Disadvantages:**
- Limited scalability.
- Difficult to share data remotely.
- Not suitable for large multi-user applications.

### B. 2-Tier Architecture

In 2-tier architecture, the client directly communicates with the database server.

```text
+------------------+
|      Client      |
|  UI + Application|
+------------------+
         |
         | Request
         v
+------------------+
|  Database Server |
+------------------+
```

**Advantages:**
- Simple architecture.
- Direct communication.
- Suitable for small applications.

**Disadvantages:**
- Database is exposed more directly to clients.
- Difficult to scale for many users.
- Business logic may be duplicated across clients.

### C. 3-Tier Architecture

In 3-tier architecture, the system is divided into three separate layers.

1. Presentation Layer
2. Application Layer
3. Database Layer

```text
+----------------------+
|  Presentation Layer  |
|     (Frontend)       |
+----------------------+
           |
           v
+----------------------+
|   Application Layer  |
|   (Backend / API)    |
+----------------------+
           |
           v
+----------------------+
|    Database Layer    |
|     (Database)       |
+----------------------+
```

**Presentation Layer:** Displays information and accepts user input.

**Application Layer:** Processes business logic and communicates with the database.

**Database Layer:** Stores and manages application data.

**Advantages:**
- Better security.
- Easier maintenance.
- Better scalability.
- Separation of responsibilities.

**Disadvantages:**
- More complex than 1-tier and 2-tier.
- Requires additional infrastructure.
- Network communication may add latency.

## 2.5 Difference Between 1-Tier, 2-Tier and 3-Tier

| Feature | 1-Tier | 2-Tier | 3-Tier |
|---|---|---|---|
| Layers | One | Two | Three |
| Database access | Same system | Direct from client | Through application server |
| Complexity | Low | Medium | Higher |
| Scalability | Low | Limited | Better |
| Security | Limited | Moderate | Better separation |
| Suitable for | Small/local applications | Small client-server apps | Modern web applications |

---

# Chapter 3 — ER Model (Entity Relationship Model)

## 3.1 What is an ER Model?

An Entity Relationship Model is a conceptual database design model used to represent entities, their attributes and the relationships between them.

It helps us understand the database structure before creating actual tables.

## 3.2 Entity

An entity is a real-world object or thing about which data is stored.

Examples:
- Student
- Teacher
- Department
- Course

**ER Diagram Symbol:** Rectangle.

## 3.3 Entity Set

An entity set is a collection of similar entities.

Example: All students in a college form the Student entity set.

## 3.4 Attributes

An attribute is a property or characteristic of an entity.

Example: A Student entity may have:

- Student_ID
- Name
- Age
- Email
- Address

**ER Diagram Symbol:** Oval.

### Types of Attributes

**1. Simple Attribute**

An attribute that cannot be divided into smaller meaningful parts.

Example: Age.

**2. Composite Attribute**

An attribute that can be divided into smaller attributes.

Example:

```text
             Name
            /    \
       First     Last
        Name     Name
```

**3. Single-Valued Attribute**

An attribute that contains only one value for each entity.

Example: Date of Birth.

**4. Multivalued Attribute**

An attribute that can contain multiple values for one entity.

Example: A student may have multiple phone numbers.

**ER Symbol:** Double oval.

**5. Derived Attribute**

An attribute whose value can be calculated from another attribute.

Example: Age can be calculated from Date of Birth.

**ER Symbol:** Dashed oval.

**6. Key Attribute**

An attribute that uniquely identifies an entity.

Example: Student_ID.

**ER Symbol:** Underlined attribute name.

## 3.5 Relationships

A relationship represents an association between two or more entities.

Example: A Student enrolls in a Course.

**ER Diagram Symbol:** Diamond.

### Types of Relationships

**1. Unary Relationship**

A relationship between entities of the same entity type.

Example: An Employee manages another Employee.

**2. Binary Relationship**

A relationship between two entity types.

Example: Student enrolls in Course.

**3. Ternary Relationship**

A relationship involving three entity types.

Example: A Supplier supplies a Product to a Project.

## 3.6 Cardinality Ratio

Cardinality describes how many entities can participate in a relationship.

### 1. One-to-One (1:1)

One entity is associated with only one entity on the other side.

Example: One person has one passport.

### 2. One-to-Many (1:N)

One entity can be associated with many entities.

Example: One department has many students.

### 3. Many-to-One (N:1)

Many entities are associated with one entity.

Example: Many students belong to one department.

### 4. Many-to-Many (M:N)

Many entities on one side can be associated with many entities on the other side.

Example: Many students enroll in many courses.

## 3.7 Participation Constraints

**Total Participation:** Every entity must participate in the relationship.

Symbol: Double line.

Example: Every employee must belong to a department.

**Partial Participation:** Participation is optional for some entities.

Symbol: Single line.

Example: An employee may or may not manage a department.

## 3.8 Strong Entity

A strong entity has its own primary key and can exist independently.

Example: Student with Student_ID.

**Symbol:** Single rectangle.

## 3.9 Weak Entity

A weak entity cannot be uniquely identified using only its own attributes. It depends on a strong entity.

Example: A dependent of an employee.

**Symbols:**
- Double rectangle for weak entity.
- Double diamond for identifying relationship.
- Partial key is usually represented with a dashed underline.

## 3.10 ER Diagram Symbols

| Symbol | Meaning |
|---|---|
| Rectangle | Entity |
| Double Rectangle | Weak Entity |
| Oval | Attribute |
| Underlined Attribute | Key Attribute |
| Double Oval | Multivalued Attribute |
| Dashed Oval | Derived Attribute |
| Diamond | Relationship |
| Double Diamond | Identifying Relationship |
| Double Line | Total Participation |

## 3.11 Steps to Design an ER Diagram

1. Identify the entities.
2. Identify their attributes.
3. Select key attributes.
4. Identify relationships.
5. Determine cardinality.
6. Determine participation constraints.
7. Draw and verify the ER diagram.

---

# Chapter 4 — Relational Database Model and Database Design

## 4.1 Relational Database Model

The relational model stores data in the form of tables, also called relations.

A table contains rows and columns.

Example:

| Student_ID | Name | Age |
|---|---|---:|
| 1 | Aman | 20 |
| 2 | Rahul | 21 |
| 3 | Priya | 19 |

## 4.2 Important Relational Terms

**Relation:** A table in a relational database.

**Tuple:** A row in a table.

**Attribute:** A column in a table.

**Domain:** The set of valid values that an attribute can contain.

**Degree:** Number of attributes or columns in a relation.

**Cardinality:** Number of tuples or rows in a relation.

## 4.3 Properties of a Relation

1. Each table has a unique name.
2. Each column has a unique name within the table.
3. Each cell contains a single value.
4. Values in a column belong to the same domain.
5. Duplicate tuples are not allowed in the mathematical relational model.
6. The order of rows and columns is not logically important.

## 4.4 Keys in DBMS

A key is an attribute or set of attributes used to identify records or establish relationships.

### 1. Super Key

A super key is any attribute or combination of attributes that uniquely identifies a row.

Example: Student_ID or Student_ID + Name.

### 2. Candidate Key

A candidate key is a minimal super key.

It uniquely identifies a row without unnecessary attributes.

### 3. Primary Key

A primary key is the candidate key selected to uniquely identify records.

Properties:
- Unique.
- Cannot contain NULL.
- One primary key constraint per table.

### 4. Alternate Key

Candidate keys that are not selected as the primary key are called alternate keys.

### 5. Foreign Key

A foreign key is an attribute that refers to a candidate key, commonly the primary key, in another table.

It maintains relationships between tables.

### 6. Composite Key

A composite key consists of two or more attributes used together to uniquely identify a row.

Example: Student_ID + Course_ID.

## 4.5 Integrity Constraints

Integrity constraints are rules used to maintain the correctness and validity of database data.

**1. Domain Constraint:** Values must belong to the allowed domain.

**2. Entity Integrity:** A primary key cannot be NULL.

**3. Referential Integrity:** A foreign key must refer to a valid existing referenced row, or be NULL when permitted.

**4. Key Constraint:** Key values must uniquely identify records.

## 4.6 Relational Algebra

Relational algebra is a procedural query language used to perform operations on relations.

Important operators:

| Operator | Symbol | Meaning |
|---|---|---|
| Selection | σ | Selects rows |
| Projection | π | Selects columns |
| Union | ∪ | Combines rows |
| Set Difference | − | Rows in first relation but not second |
| Cartesian Product | × | Combines every row of two relations |
| Rename | ρ | Renames a relation |
| Join | ⋈ | Combines related rows |

Example:

```text
σ Age > 18 (Student)
```

Selects students whose age is greater than 18.

## 4.7 Relational Algebra vs Relational Calculus

| Relational Algebra | Relational Calculus |
|---|---|
| Procedural | Non-procedural |
| Specifies how to retrieve data | Specifies what data is required |
| Uses operators | Uses logical predicates |
| Example: Selection and Projection | Example: Tuple Relational Calculus |

---

# Chapter 5 — Converting ER Model into Relational Tables

ER-to-Relational Mapping converts an ER diagram into actual database tables.

## 5.1 Strong Entity Mapping

Each strong entity becomes a separate table.

Example:

```text
Student
---------
Student_ID
Name
Age
```

Becomes:

```sql
CREATE TABLE Student (
    Student_ID INT PRIMARY KEY,
    Name VARCHAR(50),
    Age INT
);
```

## 5.2 Composite Attribute Mapping

A composite attribute is divided into its individual components.

Example:

Name = First_Name + Last_Name.

Instead of storing Name as one composite attribute, store First_Name and Last_Name as separate columns.

## 5.3 Multivalued Attribute Mapping

A multivalued attribute is converted into a separate table.

Example: One student can have multiple phone numbers.

```text
Student
-------
Student_ID
Name

Student_Phone
-------------
Student_ID
Phone_Number
```

Student_ID in Student_Phone refers to Student.

## 5.4 One-to-One Relationship (1:1)

A foreign key can be placed in either table, preferably on the side with total participation, depending on the design.

Example: Person and Passport.

## 5.5 One-to-Many Relationship (1:N)

Place the primary key of the one-side table as a foreign key in the many-side table.

Example:

```text
Department
----------
Dept_ID (PK)

Student
-------
Student_ID (PK)
Dept_ID (FK)
```

One department can have many students.

## 5.6 Many-to-Many Relationship (M:N)

Create a separate junction table containing the primary keys of both participating tables.

Example:

```text
Student
-------
Student_ID (PK)

Course
------
Course_ID (PK)

Enrollment
----------
Student_ID (FK)
Course_ID (FK)
```

A composite primary key can be formed using Student_ID and Course_ID.

## 5.7 Quick Mapping Table

| ER Concept | Relational Mapping |
|---|---|
| Strong Entity | Separate table |
| Composite Attribute | Separate columns |
| Multivalued Attribute | Separate table |
| 1:1 Relationship | Foreign key in one table |
| 1:N Relationship | Foreign key on many side |
| M:N Relationship | New junction table |
| Weak Entity | Table with owner's key and partial key |

---

# PART 2 — SQL

# Chapter 6 — Introduction to SQL

## 6.1 What is SQL?

SQL stands for Structured Query Language.

It is used to communicate with relational databases to create, retrieve, update, delete and manage data.

Example:

```sql
SELECT * FROM students;
```

## 6.2 Features of SQL

- Easy to learn.
- Supports data retrieval and modification.
- Supports table creation.
- Provides security and access control.
- Supports transaction management.
- Supports joins and complex queries.

## 6.3 SQL vs NoSQL

| SQL | NoSQL |
|---|---|
| Relational database model | Non-relational database models |
| Stores data mainly in tables | May store documents, key-value pairs, graphs, etc. |
| Often uses predefined schemas | Often supports flexible schemas |
| Supports relationships using keys and joins | Relationships are handled differently depending on the database |
| Examples: MySQL, PostgreSQL | Examples: MongoDB, Redis, Cassandra |

---

# Chapter 7 — SQL Categories

SQL commands are divided into different categories based on their purpose.

## 7.1 DDL — Data Definition Language

DDL commands are used to define and modify database structures.

Important commands:

**CREATE:** Creates database objects.

```sql
CREATE TABLE students (
    id INT,
    name VARCHAR(50)
);
```

**ALTER:** Modifies an existing database object.

```sql
ALTER TABLE students
ADD COLUMN age INT;
```

**DROP:** Permanently removes a database object.

```sql
DROP TABLE students;
```

**TRUNCATE:** Removes all records from a table while keeping its structure.

```sql
TRUNCATE TABLE students;
```

**RENAME:** Renames a database object. Exact syntax can vary between database systems.

## 7.2 DML — Data Manipulation Language

DML commands are used to modify records in a table.

**INSERT:** Adds new records.

```sql
INSERT INTO students
VALUES (1, 'Aman');
```

**UPDATE:** Modifies existing records.

```sql
UPDATE students
SET name = 'Rahul'
WHERE id = 1;
```

**DELETE:** Removes records.

```sql
DELETE FROM students
WHERE id = 1;
```

## 7.3 DQL — Data Query Language

DQL is used to retrieve data.

**SELECT:**

```sql
SELECT * FROM students;
```

## 7.4 DCL — Data Control Language

DCL commands manage database permissions.

**GRANT:** Gives permissions.

```sql
GRANT SELECT ON students TO user1;
```

**REVOKE:** Removes permissions.

```sql
REVOKE SELECT ON students FROM user1;
```

## 7.5 TCL — Transaction Control Language

TCL commands manage transactions.

**COMMIT:** Saves transaction changes permanently.

**ROLLBACK:** Reverses uncommitted changes.

**SAVEPOINT:** Creates a point within a transaction to which a partial rollback can be performed.

```sql
SAVEPOINT point1;
```

## 7.6 SQL Command Categories Summary

| Category | Full Form | Main Purpose | Commands |
|---|---|---|---|
| DDL | Data Definition Language | Structure | CREATE, ALTER, DROP, TRUNCATE |
| DML | Data Manipulation Language | Modify data | INSERT, UPDATE, DELETE |
| DQL | Data Query Language | Retrieve data | SELECT |
| DCL | Data Control Language | Permissions | GRANT, REVOKE |
| TCL | Transaction Control Language | Transactions | COMMIT, ROLLBACK, SAVEPOINT |

## 7.7 DELETE vs TRUNCATE vs DROP

| DELETE | TRUNCATE | DROP |
|---|---|---|
| Removes selected or all rows | Removes all rows | Removes entire table |
| Supports WHERE | Does not support WHERE | Does not support WHERE |
| Table structure remains | Table structure remains | Table structure is removed |
| DML command | Commonly classified as DDL | DDL command |

---

# Chapter 8 — SQL Clauses

A clause is a part of an SQL statement that performs a specific operation.

## 8.1 SELECT

Used to retrieve columns from a table.

```sql
SELECT name, age
FROM students;
```

## 8.2 FROM

Specifies the table from which data is retrieved.

```sql
SELECT *
FROM students;
```

## 8.3 WHERE

Filters individual rows based on a condition.

```sql
SELECT *
FROM students
WHERE age > 18;
```

## 8.4 DISTINCT

Removes duplicate values from the result.

```sql
SELECT DISTINCT city
FROM students;
```

## 8.5 ORDER BY

Sorts the result.

```sql
SELECT *
FROM students
ORDER BY age DESC;
```

- ASC = Ascending order.
- DESC = Descending order.

## 8.6 GROUP BY

Groups rows that have the same values in specified columns.

Usually used with aggregate functions.

```sql
SELECT department, COUNT(*)
FROM students
GROUP BY department;
```

## 8.7 HAVING

Filters groups after GROUP BY.

```sql
SELECT department, COUNT(*)
FROM students
GROUP BY department
HAVING COUNT(*) > 5;
```

## 8.8 LIMIT

Restricts the number of returned rows.

```sql
SELECT *
FROM students
LIMIT 5;
```

## 8.9 AS

Provides an alias to a column or table.

```sql
SELECT name AS student_name
FROM students;
```

## 8.10 LIKE

Used for pattern matching.

- `%` represents zero or more characters.
- `_` represents exactly one character.

```sql
SELECT *
FROM students
WHERE name LIKE 'A%';
```

## 8.11 Aggregate Functions

Aggregate functions perform calculations on multiple rows and return a single result per group.

| Function | Purpose |
|---|---|
| COUNT() | Counts rows or non-NULL values |
| SUM() | Calculates total |
| AVG() | Calculates average |
| MIN() | Finds minimum value |
| MAX() | Finds maximum value |

## 8.12 WHERE vs HAVING

| WHERE | HAVING |
|---|---|
| Filters individual rows | Filters groups |
| Applied before grouping | Applied after grouping |
| Commonly used with normal conditions | Commonly used with aggregate conditions |
| Can be used without GROUP BY | Commonly used with GROUP BY |

---

# Chapter 9 — SQL String Functions

String functions are used to manipulate and retrieve information from text values.

Assume a table named `students` containing a `name` column.

## 9.1 UPPER()

Converts text into uppercase.

```sql
SELECT UPPER('hello');
```

Result: `HELLO`

## 9.2 LOWER()

Converts text into lowercase.

```sql
SELECT LOWER('HELLO');
```

Result: `hello`

## 9.3 LENGTH()

Returns the length of a string.

```sql
SELECT LENGTH('Harshil');
```

Result: `7`

## 9.4 SUBSTRING()

Extracts a portion of a string.

```sql
SELECT SUBSTRING('Database' FROM 1 FOR 4);
```

Result: `Data`

## 9.5 Other Common String Functions

| Function | Purpose |
|---|---|
| TRIM() | Removes leading and trailing spaces |
| REPLACE() | Replaces part of a string |
| CONCAT() | Joins strings |
| LEFT() | Returns characters from the left |
| RIGHT() | Returns characters from the right |

## 9.6 CASE Statement

CASE is used to apply conditional logic inside an SQL query.

```sql
SELECT
    name,
    marks,
    CASE
        WHEN marks >= 80 THEN 'Excellent'
        WHEN marks >= 60 THEN 'Good'
        ELSE 'Needs Improvement'
    END AS result
FROM students;
```

It works similarly to if-else logic in programming.

---

# Chapter 10 — SQL Joins

## 10.1 What is a JOIN?

A JOIN is used to combine rows from two or more tables based on a related column.

Example:

**Students**

| Student_ID | Name |
|---|---|
| 1 | Aman |
| 2 | Rahul |
| 3 | Priya |

**Marks**

| Student_ID | Marks |
|---|---:|
| 1 | 90 |
| 2 | 80 |

## 10.2 INNER JOIN

Returns only matching records from both tables.

```sql
SELECT *
FROM Students s
INNER JOIN Marks m
ON s.Student_ID = m.Student_ID;
```

Result contains Aman and Rahul because they have matching records.

## 10.3 LEFT JOIN

Returns all records from the left table and matching records from the right table.

If there is no match, right-side columns contain NULL.

```sql
SELECT *
FROM Students s
LEFT JOIN Marks m
ON s.Student_ID = m.Student_ID;
```

All students are returned, including Priya.

## 10.4 RIGHT JOIN

Returns all records from the right table and matching records from the left table.

If there is no match, left-side columns contain NULL.

```sql
SELECT *
FROM Students s
RIGHT JOIN Marks m
ON s.Student_ID = m.Student_ID;
```

## 10.5 FULL OUTER JOIN

Returns all records from both tables.

Matching rows are combined. Non-matching rows from either side also appear with NULL values for missing columns.

```sql
SELECT *
FROM Students s
FULL OUTER JOIN Marks m
ON s.Student_ID = m.Student_ID;
```

**Note:** MySQL does not directly support FULL OUTER JOIN syntax. It can be emulated using LEFT JOIN, RIGHT JOIN and UNION.

## 10.6 CROSS JOIN

Returns the Cartesian product of two tables.

Every row of the first table is combined with every row of the second table.

```sql
SELECT *
FROM Students
CROSS JOIN Courses;
```

If Table A has 3 rows and Table B has 4 rows, the result contains:

`3 × 4 = 12 rows`

## 10.7 SELF JOIN

A SELF JOIN joins a table with itself.

Example: An Employee table where each employee has a manager who is also an employee.

```sql
SELECT
    e.name AS employee,
    m.name AS manager
FROM Employee e
JOIN Employee m
ON e.manager_id = m.employee_id;
```

## 10.8 JOIN Summary

| Join | Result |
|---|---|
| INNER JOIN | Only matching rows |
| LEFT JOIN | All left rows + matching right rows |
| RIGHT JOIN | All right rows + matching left rows |
| FULL OUTER JOIN | All rows from both tables |
| CROSS JOIN | Every possible combination |
| SELF JOIN | Table joined with itself |

## 10.9 JOIN vs UNION

| JOIN | UNION |
|---|---|
| Combines columns from related tables | Combines rows from query results |
| Horizontal combination | Vertical combination |
| Uses related columns or join conditions | Requires compatible result columns |
| Can return more columns | Keeps the same number of result columns |

## 10.10 ON vs WHERE

- **ON:** Specifies the condition used to match rows during a JOIN.
- **WHERE:** Filters rows after the FROM/JOIN result is formed.

Important: With outer joins, moving a condition from ON to WHERE can change the result.

---

# Chapter 11 — SQL Set Operations

Set operations combine the results of two or more SELECT queries.

## 11.1 Rules of Set Operations

1. Both queries should return the same number of columns.
2. Corresponding columns should have compatible data types.
3. Column order must match.
4. ORDER BY is generally applied at the end of the combined query.

## 11.2 UNION

Combines the results of two queries and removes duplicate rows.

```sql
SELECT city FROM Students
UNION
SELECT city FROM Teachers;
```

## 11.3 UNION ALL

Combines the results and keeps duplicate rows.

```sql
SELECT city FROM Students
UNION ALL
SELECT city FROM Teachers;
```

## 11.4 INTERSECT

Returns only rows common to both query results.

```sql
SELECT city FROM Students
INTERSECT
SELECT city FROM Teachers;
```

## 11.5 EXCEPT

Returns rows present in the first query but not in the second query.

```sql
SELECT city FROM Students
EXCEPT
SELECT city FROM Teachers;
```

## 11.6 Set Operations Comparison

| Operation | Meaning | Duplicates |
|---|---|---|
| UNION | Combines results | Removed |
| UNION ALL | Combines results | Kept |
| INTERSECT | Common rows | Removed |
| EXCEPT | First result minus second | Removed |

**Database note:**
- MySQL supports UNION and UNION ALL.
- MySQL 8.x supports INTERSECT and EXCEPT in modern releases; older versions do not.
- Oracle uses MINUS for the equivalent of EXCEPT.

---

# Chapter 12 — SQL Subqueries

## 12.1 What is a Subquery?

A subquery is a query written inside another SQL query.

It is also called an inner query or nested query.

Example:

```sql
SELECT *
FROM Students
WHERE marks > (
    SELECT AVG(marks)
    FROM Students
);
```

The inner query calculates the average marks, and the outer query finds students with marks above that average.

## 12.2 Types of Subqueries

### 1. Single-Row Subquery

Returns only one row.

Often used with operators such as `=`, `>`, `<`.

```sql
SELECT *
FROM Students
WHERE marks = (
    SELECT MAX(marks)
    FROM Students
);
```

### 2. Multiple-Row Subquery

Returns multiple rows.

Often used with IN, ANY or ALL.

```sql
SELECT *
FROM Students
WHERE department_id IN (
    SELECT department_id
    FROM Departments
);
```

### 3. Nested Subquery

A subquery written inside another subquery.

### 4. Correlated Subquery

A subquery that depends on the outer query and executes logically for each row considered by the outer query.

```sql
SELECT *
FROM Students s
WHERE marks > (
    SELECT AVG(marks)
    FROM Students
    WHERE department_id = s.department_id
);
```

## 12.3 EXISTS

EXISTS checks whether a subquery returns at least one row.

```sql
SELECT *
FROM Departments d
WHERE EXISTS (
    SELECT 1
    FROM Students s
    WHERE s.department_id = d.department_id
);
```

It returns departments that have at least one student.

## 12.4 IN vs EXISTS

| IN | EXISTS |
|---|---|
| Checks whether a value matches a value in a list/result | Checks whether the subquery returns any row |
| Compares values | Checks row existence |
| Useful for matching against a set | Useful for existence checks |
| NULL handling can affect results | Often preferred for correlated existence checks |

## 12.5 JOIN vs Subquery

| JOIN | Subquery |
|---|---|
| Combines data from tables | Uses one query inside another |
| Useful for retrieving related columns | Useful for filtering or calculating intermediate results |
| Can be easier for related-table output | Can make complex conditions easier to understand |

---

# Chapter 13 — SQL Views

## 13.1 What is a View?

A view is a virtual table created using a SELECT query.

A normal view generally stores the query definition, not a separate copy of the underlying table data.

Example:

```sql
CREATE VIEW high_marks AS
SELECT name, marks
FROM Students
WHERE marks > 80;
```

Retrieve data:

```sql
SELECT * FROM high_marks;
```

## 13.2 Why Use Views?

- Simplifies complex queries.
- Provides controlled access to data.
- Hides unnecessary columns.
- Improves query reusability.
- Helps present data in a required format.

## 13.3 Creating a View

```sql
CREATE VIEW student_view AS
SELECT name, age
FROM Students;
```

## 13.4 Replacing a View

```sql
CREATE OR REPLACE VIEW student_view AS
SELECT name, age, city
FROM Students;
```

## 13.5 Dropping a View

```sql
DROP VIEW student_view;
```

## 13.6 Types of Views

**Simple View:** Usually created from one table without complex operations.

**Complex View:** May use multiple tables, joins, grouping or aggregate functions.

## 13.7 Advantages of Views

- Security by exposing only selected data.
- Query simplification.
- Logical data independence.
- Reusable query definitions.

## 13.8 Disadvantages of Views

- Complex views can be difficult to maintain.
- Some views cannot be updated directly.
- A normal view does not automatically improve query performance.
- Performance depends on the underlying query and database optimizer.

## 13.9 Table vs View

| Table | View |
|---|---|
| Stores actual data | Normally stores a query definition |
| Occupies storage for its data | Usually stores little metadata |
| Data is directly inserted/updated | Update support depends on the view |
| Independent database object | Depends on underlying objects |

---

# PART 3 — DATABASE DESIGN AND TRANSACTIONS

# Chapter 14 — Normalization

## 14.1 What is Normalization?

Normalization is the process of organizing data in a database to reduce unnecessary duplication and prevent data anomalies.

It divides large tables into smaller related tables while maintaining relationships between them.

## 14.2 Why is Normalization Needed?

- Reduces data redundancy.
- Improves data consistency.
- Avoids insertion anomalies.
- Avoids update anomalies.
- Avoids deletion anomalies.
- Makes database design more organized.

## 14.3 Database Anomalies

An anomaly is an unwanted problem that occurs due to poor database design.

### 1. Insertion Anomaly

Occurs when we cannot insert certain information without inserting unrelated information.

Example: We cannot add a department unless at least one student is added to it.

### 2. Update Anomaly

Occurs when the same information is stored in multiple rows and all copies must be updated.

Example: A department name is stored in 50 student records. If the name changes, all 50 rows must be updated.

### 3. Deletion Anomaly

Occurs when deleting one record unintentionally removes other important information.

Example: Deleting the only student in a department also removes the only stored information about that department.

## 14.4 Functional Dependency

A functional dependency describes a relationship between attributes.

If attribute A determines attribute B, it is written as:

`A → B`

This means each value of A is associated with exactly one value of B in the relation.

Example:

`Student_ID → Student_Name`

Student_ID determines the student's name.

**Determinant:** Attribute on the left side.

**Dependent Attribute:** Attribute on the right side.

## 14.5 Types of Functional Dependencies

**Trivial Functional Dependency:** The right-side attributes are a subset of the left-side attributes.

Example:

`(A, B) → A`

**Non-Trivial Functional Dependency:** The right-side attributes are not a subset of the left-side attributes.

Example:

`Student_ID → Student_Name`

## 14.6 Armstrong's Axioms

Armstrong's axioms are rules used to infer functional dependencies.

### 1. Reflexivity

If B is a subset of A, then:

`A → B`

Example:

`(Student_ID, Name) → Name`

### 2. Augmentation

If:

`A → B`

Then:

`AC → BC`

Adding the same attributes to both sides preserves the dependency.

### 3. Transitivity

If:

`A → B`

and

`B → C`

Then:

`A → C`

### Other Derived Rules

- **Union:** If A → B and A → C, then A → BC.
- **Decomposition:** If A → BC, then A → B and A → C.
- **Pseudotransitivity:** If A → B and BC → D, then AC → D.

## 14.7 First Normal Form (1NF)

A relation is in 1NF when:

- Each cell contains a single atomic value.
- There are no repeating groups.
- Each row can be uniquely identified.

**Example of violation:**

| Student_ID | Name | Phone |
|---|---|---|
| 1 | Aman | 9999, 8888 |

Phone contains multiple values.

**Correct design:**

| Student_ID | Name |
|---|---|
| 1 | Aman |

Separate Phone table:

| Student_ID | Phone |
|---|---|
| 1 | 9999 |
| 1 | 8888 |

## 14.8 Second Normal Form (2NF)

A relation is in 2NF when:

1. It is already in 1NF.
2. Every non-prime attribute is fully functionally dependent on every candidate key.

In simple words, there must be no partial dependency of a non-prime attribute on a proper subset of a candidate key.

**Partial Dependency Example:**

Suppose a table has a composite key:

`(Student_ID, Course_ID)`

But:

- Student_ID → Student_Name
- Course_ID → Course_Name

Student_Name depends only on part of the composite key.

This is a partial dependency.

We can separate the information into Student, Course and Enrollment tables.

## 14.9 Third Normal Form (3NF)

A relation is in 3NF when:

1. It is already in 2NF.
2. There is no improper transitive dependency of non-prime attributes on candidate keys.

Formal condition: For every non-trivial functional dependency `X → A`, either X is a superkey or A is a prime attribute.

**Example:**

- Student_ID → Department_ID
- Department_ID → Department_Name

Therefore, Student_ID indirectly determines Department_Name.

This is a transitive dependency when the relevant attributes are non-prime.

Separate Department information into its own table.

## 14.10 Boyce-Codd Normal Form (BCNF)

BCNF is a stronger version of 3NF.

A relation is in BCNF if, for every non-trivial functional dependency:

`X → Y`

X must be a superkey.

In simple words, every determinant must be a superkey.

## 14.11 3NF vs BCNF

| 3NF | BCNF |
|---|---|
| Less strict than BCNF | Stronger than 3NF |
| Allows a non-superkey determinant in certain cases when the dependent attribute is prime | Every determinant must be a superkey |
| May still allow some redundancy | Removes more dependency-related redundancy |

## 14.12 Fourth Normal Form (4NF)

A relation is in 4NF if it is in BCNF and has no non-trivial multivalued dependency unless its determinant is a superkey.

It is used to handle independent multivalued facts.

## 14.13 Fifth Normal Form (5NF)

A relation is in 5NF if every non-trivial join dependency is implied by its candidate keys.

It prevents unnecessary redundancy caused by complex join dependencies.

## 14.14 Denormalization

Denormalization is the process of intentionally introducing controlled redundancy into a database to improve read performance.

**Advantages:**
- Can reduce the number of joins.
- Can improve read performance.
- Useful for reporting and analytics.

**Disadvantages:**
- Increases storage requirements.
- Can introduce update anomalies.
- Requires careful data consistency management.

## 14.15 Normal Forms Summary

| Normal Form | Main Rule |
|---|---|
| 1NF | Atomic values; no repeating groups |
| 2NF | 1NF + no partial dependency of non-prime attributes |
| 3NF | 2NF + proper removal of transitive dependency |
| BCNF | Every determinant must be a superkey |
| 4NF | Removes improper multivalued dependencies |
| 5NF | Handles non-trivial join dependencies |

---

# Chapter 15 — ACID Properties

## 15.1 What is a Transaction?

A transaction is a sequence of database operations treated as one logical unit of work.

Example: Transferring ₹1,000 from Account A to Account B.

1. Debit ₹1,000 from A.
2. Credit ₹1,000 to B.

Both operations should succeed together.

## 15.2 What are ACID Properties?

ACID properties ensure that database transactions are reliable and safe.

ACID stands for:

- Atomicity
- Consistency
- Isolation
- Durability

## 15.3 Atomicity

Atomicity means **all or nothing**.

A transaction must either complete fully or have no effect.

Example:

If ₹1,000 is deducted from Account A but cannot be added to Account B, the deduction must be reversed using ROLLBACK.

**Remember:** Complete transaction or no transaction.

## 15.4 Consistency

Consistency ensures that a transaction moves the database from one valid state to another valid state.

All database constraints and rules must remain satisfied.

Example: If the total amount in two accounts is ₹10,000 before a transfer, it should remain ₹10,000 after the transfer.

**Remember:** Database rules must not be violated.

## 15.5 Isolation

Isolation means concurrent transactions should not interfere with each other incorrectly.

Each transaction should behave as if it is executing independently.

Example: Two users withdrawing money from the same account should not accidentally overwrite each other's updates.

**Remember:** Concurrent transactions must be controlled.

## 15.6 Durability

Durability means that once a transaction is committed, its changes remain permanent even after a system failure.

Example: After a successful bank transfer and COMMIT, the updated balances should remain saved even if the server crashes.

**Remember:** Committed changes must survive failures.

## 15.7 ACID Summary

| Property | Meaning | Simple Explanation |
|---|---|---|
| Atomicity | All or Nothing | All operations succeed or none |
| Consistency | Valid State | Rules remain satisfied |
| Isolation | Independent Execution | Transactions do not interfere incorrectly |
| Durability | Permanent Changes | Committed data is not lost |

## 15.8 Transaction States

```text
        Active
           |
           v
 Partially Committed
           |
           v
       Committed
```

If a failure occurs:

```text
       Active
          |
          v
        Failed
          |
          v
        Aborted
```

**Active:** Transaction is executing.

**Partially Committed:** Final operation has executed, but commit is not yet fully completed.

**Committed:** Transaction completed successfully.

**Failed:** Transaction cannot continue.

**Aborted:** Transaction has been rolled back.

---

# Chapter 16 — Atomicity, Durability and Recovery Mechanisms

## 16.1 What is Database Recovery?

Database recovery is the process of restoring a database to a correct and consistent state after a failure.

Failures may occur due to:

- Power failure.
- System crash.
- Hardware failure.
- Software error.
- Transaction failure.

Recovery mainly supports Atomicity and Durability.

## 16.2 Shadow Copy Scheme

The Shadow Copy Scheme maintains two database copies:

1. Old or Shadow Copy.
2. New Copy.

A pointer called `db-pointer` points to the currently valid database copy.

### Working

**Step 1:** When a transaction starts, a new database copy is created.

**Step 2:** All transaction updates are performed on the new copy. The old copy remains unchanged.

**Step 3 — If transaction aborts:** Delete the new copy and keep the old copy.

**Step 4 — If transaction commits:** Write the new copy safely to disk and update `db-pointer` to point to the new copy.

**Step 5:** The old copy can then be deleted.

### Diagram

```text
Transaction Starts
        |
        v
 Create New Copy
        |
        v
  Perform Updates
        |
        v
  Commit or Abort?
      /       \
    Abort     Commit
      |          |
      v          v
 Delete New   Write New DB
 Copy         to Disk
                 |
                 v
            Update Pointer
                 |
                 v
             New DB Active
```

### How It Provides Atomicity

If the transaction fails before commit, the pointer still refers to the old database.

If it commits, the pointer is switched to the new database.

Thus, partial changes are not made current.

### How It Provides Durability

The new database must be written safely before the pointer is updated.

After the pointer update, the new database remains the current valid copy even after a crash.

### Disadvantage

Copying the entire database for a small update can require significant storage and time.

## 16.3 Log-Based Recovery

Log-based recovery maintains a log containing records of database operations.

Example:

```text
<T1, A, 100, 500>
```

Meaning:

- Transaction: T1
- Data item: A
- Old value: 100
- New value: 500

The log helps the DBMS recover after failures.

## 16.4 Write-Ahead Logging (WAL)

Write-Ahead Logging means that the log record must be written to stable storage before the corresponding database modification is written to disk.

```text
Write Log
    |
    v
Write Database
```

This ensures that the DBMS has recovery information if a crash occurs.

## 16.5 Deferred Database Modification

In deferred modification, actual database updates are postponed until the transaction successfully completes.

### Working

1. Record intended changes in the log.
2. Do not immediately update the database.
3. After successful commit, apply the changes.

**Recovery:**

- Committed transactions → REDO.
- Uncommitted transactions → IGNORE.

**Main point:** Deferred modification generally requires REDO, not UNDO.

## 16.6 Immediate Database Modification

In immediate modification, the database may be updated before the transaction commits.

Therefore, the log must store old and new values.

Example:

```text
<T1, A, 100, 500>
```

If the transaction fails before commit, the DBMS uses the old value to restore the database.

If a committed transaction's changes are missing after a crash, the DBMS uses the new value to reapply them.

**Recovery:**
- Uncommitted transactions → UNDO.
- Committed transactions → REDO.

## 16.7 UNDO vs REDO

| UNDO | REDO |
|---|---|
| Reverses changes | Reapplies changes |
| Uses old value | Uses new value |
| Used for failed/uncommitted transactions | Used for committed transactions whose changes need to be reapplied |

## 16.8 Deferred vs Immediate Modification

| Feature | Deferred | Immediate |
|---|---|---|
| Database update | After successful completion | During transaction |
| Uncommitted data in database | No | Possible |
| Old value in log | Usually not required | Required |
| Recovery | REDO | UNDO + REDO |

## 16.9 Shadow Copy vs Log-Based Recovery

| Shadow Copy | Log-Based Recovery |
|---|---|
| Maintains old and new database copies | Maintains transaction log |
| May copy the entire database | Records individual changes |
| Can require high storage | Usually more storage-efficient |
| Uses pointer switching | Uses log records for recovery |

---

# PART 4 — DATABASE PERFORMANCE AND CONCURRENCY

# Chapter 17 — Indexing in DBMS

## 17.1 What is Indexing?

Indexing is a data structure technique used to improve the speed of data retrieval from a database.

It helps the DBMS locate records quickly and reduces disk I/O.

Example:

```sql
SELECT *
FROM Students
WHERE Student_ID = 101;
```

An index on Student_ID can help locate the required record faster.

## 17.2 Search Key

A search key is the attribute or set of attributes used to search for records.

Example: Student_ID.

A search key does not always have to be a primary key.

## 17.3 Data Reference

A data reference is a pointer or address that helps locate the actual record or data block.

## 17.4 Index File

An index file stores search keys and references to the actual data.

Index entries are generally organized to make searching efficient.

## 17.5 Types of Indexing

### A. Primary Index

A primary index is associated with a data file that is physically ordered according to the search key.

Important:
- Data file is sorted by the search key.
- Usually implemented as a sparse index.
- The search key may be a primary key or another ordering attribute.

### B. Secondary Index

A secondary index is created on a search key that does not determine the physical ordering of the data file.

Important:
- Data file is not physically sorted by that search key.
- Can be created on key or non-key attributes.
- Usually dense.

## 17.6 Dense Index

A dense index contains an index entry for every search-key value.

Example:

```text
101 → Record 1
102 → Record 2
103 → Record 3
104 → Record 4
```

**Advantages:**
- Direct access to individual search-key values.
- Fast lookup.

**Disadvantages:**
- Requires more storage.
- Needs more maintenance during insertions, deletions and updates.

## 17.7 Sparse Index

A sparse index contains entries for only some search-key values, often one entry per data block.

Example:

```text
Block 1: 101, 102, 103
Block 2: 104, 105, 106
Block 3: 107, 108, 109
```

Index:

```text
101 → Block 1
104 → Block 2
107 → Block 3
```

The DBMS locates the relevant block and then searches inside it.

**Advantages:**
- Requires less storage.
- Fewer index entries.

**Disadvantages:**
- May require searching within the selected block.
- Depends on the data file being suitably ordered.

## 17.8 Dense vs Sparse Index

| Dense Index | Sparse Index |
|---|---|
| Entry for every search-key value | Entry for selected search-key values |
| More storage | Less storage |
| Direct access to key entries | May search inside a block |
| Usually secondary indexes | Commonly primary indexes |

## 17.9 Primary vs Secondary Index

| Primary Index | Secondary Index |
|---|---|
| Data file is ordered by search key | Data file is not ordered by search key |
| Usually sparse | Usually dense |
| Clustering index | Non-clustering index |

## 17.10 Multi-Level Indexing

When an index becomes too large, another index can be created on top of it.

This is called multi-level indexing.

```text
Top-Level Index
       |
       v
Second-Level Index
       |
       v
First-Level Index
       |
       v
Data File
```

It reduces the amount of searching required in large indexes.

## 17.11 Advantages of Indexing

- Faster data retrieval.
- Reduces disk I/O.
- Improves search operations.
- Can improve JOIN and sorting performance.

## 17.12 Disadvantages of Indexing

- Requires additional storage.
- INSERT operations may become slower.
- UPDATE operations may need index maintenance.
- DELETE operations may need index entry removal.
- Too many indexes can reduce write performance.

**Important:** Indexing improves read performance but adds maintenance overhead.

---

# Chapter 18 — Query Processing and Query Optimization

## 18.1 What is Query Processing?

Query Processing is the process of converting an SQL query into an executable form and executing it to produce the required result.

## 18.2 What is Query Optimization?

Query Optimization is the process of selecting the most efficient execution plan for a query.

Its main goals are:

- Reduce execution time.
- Reduce disk I/O.
- Reduce CPU usage.
- Improve database performance.

## 18.3 Steps in Query Processing

```text
SQL Query
    |
    v
Parsing
    |
    v
Validation
    |
    v
Query Optimization
    |
    v
Execution Plan
    |
    v
Query Execution
    |
    v
Result
```

### Step 1: Parsing

The parser checks the SQL query for syntax errors and creates an internal representation, such as a parse tree.

Example:

`SELEC * FROM Students;`

This contains a syntax error.

### Step 2: Validation

The DBMS checks:

- Whether the table exists.
- Whether the columns exist.
- Whether the user has permission.
- Whether the query is semantically valid.

### Step 3: Query Optimization

The optimizer evaluates different execution strategies and estimates their costs.

It may consider:
- Full table scan.
- Index scan.
- Join order.
- Join algorithm.
- Available indexes.

### Step 4: Execution

The selected execution plan is executed and the result is returned.

## 18.4 Query Execution Plan

A query execution plan describes how the DBMS intends to execute a query.

Example:

```text
Full Table Scan
       |
       v
Filter Rows
       |
       v
Return Result
```

Another possible plan:

```text
Index Scan
     |
     v
Fetch Matching Rows
     |
     v
Return Result
```

The optimizer estimates which plan is cheaper.

## 18.5 Selection and Projection

**Selection (σ):** Selects rows that satisfy a condition.

Example:

```sql
SELECT *
FROM Students
WHERE marks > 80;
```

**Projection (π):** Selects particular columns.

Example:

```sql
SELECT name, marks
FROM Students;
```

| Selection | Projection |
|---|---|
| Selects rows | Selects columns |
| Uses conditions such as WHERE | Uses selected column names |
| Symbol σ | Symbol π |

## 18.6 Join Processing

A join combines rows from related tables.

The DBMS can use different algorithms to perform joins.

### 1. Nested Loop Join

For each row in the first table, the DBMS compares rows in the second table.

**Advantages:**
- Simple.
- Useful for small tables or suitable indexed lookups.

**Disadvantages:**
- Can be slow for large tables without useful indexes.

### 2. Hash Join

A hash table is built using join keys from one input, and matching keys are searched from the other input.

Mainly useful for equality joins.

**Advantage:** Often efficient for large equality joins.

### 3. Sort-Merge Join

Both inputs are sorted on the join key and then merged by comparing matching values.

**Advantage:** Useful when inputs are already sorted or sorting is otherwise beneficial.

## 18.7 Cost Estimation

The optimizer estimates the cost of different execution plans.

Factors include:
- Number of rows.
- Number of disk pages.
- Available indexes.
- Join order.
- Join algorithm.
- Sorting requirements.
- Disk I/O cost.

The optimizer generally prefers the plan with the lowest estimated cost.

## 18.8 EXPLAIN

EXPLAIN displays the execution plan chosen by the database.

Example in MySQL:

```sql
EXPLAIN
SELECT *
FROM Students
WHERE student_id = 10;
```

Important columns include:

| Column | Meaning |
|---|---|
| table | Table being accessed |
| type | Access method |
| possible_keys | Indexes that may be used |
| key | Index actually selected |
| rows | Estimated rows examined |
| Extra | Additional execution information |

## 18.9 Common MySQL Access Types

- **const:** Very efficient access when at most one matching row is expected.
- **ref:** Uses a non-unique index lookup.
- **range:** Uses an index to scan a range of values.
- **ALL:** Full table scan.

## 18.10 When Indexes May Not Help

- The table is very small.
- Most rows match the query condition.
- The query applies functions to indexed columns in a way that prevents efficient index use.
- A normal B-tree index cannot efficiently support a leading-wildcard search such as `LIKE '%adil'`.

---

# Chapter 19 — Concurrency Control

## 19.1 What is Concurrency Control?

Concurrency Control is a DBMS mechanism used to manage multiple transactions executing at the same time while maintaining data consistency and correctness.

Example:

Two users access the same bank account at the same time.

Concurrency control prevents their operations from producing incorrect results.

## 19.2 Why is Concurrency Needed?

Many users may access a database simultaneously.

Concurrency improves:
- CPU utilization.
- Resource utilization.
- Throughput.
- Response time.

Executing every transaction one by one may reduce performance.

However, uncontrolled concurrency can create problems.

## 19.3 Problems of Concurrency

### 1. Lost Update

A lost update occurs when two transactions read the same data and both update it, causing one update to overwrite the other.

Example:

```text
Initial Balance = 1000

T1 reads 1000
T2 reads 1000

T1 calculates 1000 - 200 = 800
T2 calculates 1000 + 300 = 1300

T1 writes 800
T2 writes 1300
```

The update made by T1 is lost.

Expected balance: 1100.

Actual balance: 1300.

### 2. Dirty Read

A dirty read occurs when one transaction reads data written by another transaction before it commits.

Example:

```text
Initial Balance = 1000

T1 updates balance to 500
T2 reads balance = 500
T1 performs ROLLBACK
```

The actual balance returns to 1000, but T2 already read the uncommitted value 500.

### 3. Non-Repeatable Read

A non-repeatable read occurs when the same transaction reads the same row twice and gets different values because another transaction updated and committed that row.

Example:

```text
T1 reads Balance = 1000

T2 updates Balance = 1500
T2 commits

T1 reads Balance again = 1500
```

### 4. Phantom Read

A phantom read occurs when the same query returns a different set or number of rows because another transaction inserted or deleted rows that satisfy the query condition.

Example:

First query:

```sql
SELECT *
FROM Students
WHERE marks > 80;
```

It returns Aman and Rahul.

Another transaction inserts Priya with 90 marks.

The first transaction executes the same query again and now gets Aman, Rahul and Priya.

Priya is a phantom row.

## 19.4 Concurrency Problems Summary

| Problem | Meaning |
|---|---|
| Lost Update | One transaction overwrites another's update |
| Dirty Read | Reads uncommitted data |
| Non-Repeatable Read | Same row gives different values on repeated reads |
| Phantom Read | Repeated query returns a different set of rows |

## 19.5 Serializability

Serializability is a correctness concept for concurrent transaction schedules.

A schedule is serializable if its result is equivalent to some serial execution of the same transactions.

It allows concurrency while preserving the correctness of transaction execution.

---

# Chapter 20 — Lock-Based Concurrency Control

## 20.1 What is a Lock?

A lock is a mechanism used by the DBMS to control access to a data item.

A transaction may need to acquire an appropriate lock before reading or writing data.

## 20.2 Shared Lock (S Lock)

A Shared Lock is used when a transaction wants to read data.

Multiple transactions can hold a Shared Lock on the same item at the same time.

Example:

```text
T1 → S Lock(A)
T2 → S Lock(A)

Both transactions can read A.
```

## 20.3 Exclusive Lock (X Lock)

An Exclusive Lock is used when a transaction wants to modify or write data.

Only one transaction can hold an Exclusive Lock on a data item.

Other transactions cannot obtain conflicting shared or exclusive locks on that item until the lock is released.

## 20.4 Lock Compatibility

| Existing Lock | Requested Lock | Result |
|---|---|---|
| S | S | Allowed |
| S | X | Wait |
| X | S | Wait |
| X | X | Wait |

## 20.5 Lock-Based Protocol

Basic working:

```text
Transaction
     |
     v
Request Lock
     |
     v
Lock Available?
   /       \
 Yes        No
  |          |
  v          v
Access      Wait
Data
```

## 20.6 Two-Phase Locking (2PL)

Two-Phase Locking is a concurrency control protocol that divides transaction lock operations into two phases.

**1. Growing Phase**
- Transaction can acquire locks.
- Transaction cannot release locks.

**2. Shrinking Phase**
- Transaction can release locks.
- Transaction cannot acquire new locks.

```text
Growing Phase
     |
     | Acquire Locks
     v
Lock Point
     |
     v
Shrinking Phase
     |
     | Release Locks
     v
Transaction Ends
```

2PL helps ensure conflict serializability.

## 20.7 Strict Two-Phase Locking

Strict 2PL holds exclusive locks until the transaction commits or aborts.

This prevents other transactions from reading or overwriting uncommitted writes and helps avoid cascading rollbacks.

## 20.8 Advantages of Lock-Based Concurrency Control

- Prevents conflicting operations.
- Helps maintain consistency.
- Supports serializable execution.
- Controls simultaneous access.

## 20.9 Disadvantages

- Transactions may have to wait.
- Can reduce concurrency.
- May lead to deadlocks.
- Lock management creates overhead.

## 20.10 Deadlock

A deadlock occurs when two or more transactions wait indefinitely for resources locked by each other.

Example:

```text
T1 holds Lock A and waits for Lock B.
T2 holds Lock B and waits for Lock A.
```

Neither transaction can continue.

---

# Chapter 21 — Database Clustering

## 21.1 What is Database Clustering?

Database clustering is the process of connecting multiple database servers or instances so that they work together as a database system.

It can improve availability, reliability and workload distribution depending on the architecture.

## 21.2 Why is Clustering Needed?

A single database server may become overloaded when:

- Number of users increases.
- Number of requests increases.
- Data volume becomes large.
- High availability is required.

Clustering can distribute work or provide standby systems.

## 21.3 Node

A node is an individual server or database instance that participates in a cluster.

## 21.4 Cluster

A cluster is a group of connected nodes that work together.

## 21.5 Replication

Replication means maintaining copies of database data on multiple servers.

Example:

```text
        Primary Server
               |
        +------+------+
        |             |
        v             v
     Replica 1     Replica 2
```

Replication can improve data availability and support read scaling, depending on the configuration.

## 21.6 Load Balancing

Load balancing means distributing requests among multiple servers.

Example:

```text
       Users
         |
         v
   Load Balancer
     /    |    \
    v     v     v
   S1    S2    S3
```

It helps prevent one server from receiving all the workload.

## 21.7 High Availability

High Availability means keeping a system operational with minimal downtime.

If one node fails, another node may take over.

## 21.8 Failover

Failover is the process of switching operations to a standby or healthy server when the primary server fails.

## 21.9 Advantages of Clustering

- High availability.
- Better fault tolerance.
- Workload distribution.
- Improved reliability.
- Potential scalability.

## 21.10 Disadvantages of Clustering

- More infrastructure cost.
- Complex configuration.
- Replication and synchronization challenges.
- Monitoring and maintenance overhead.
- Network failures can affect cluster operations.

## 21.11 Clustering vs Replication vs Load Balancing

| Concept | Meaning |
|---|---|
| Clustering | Multiple nodes work together |
| Replication | Maintains copies of data |
| Load Balancing | Distributes requests |
| High Availability | Keeps the system operational |
| Failover | Switches to another node after failure |

---

# Chapter 22 — Partitioning and Sharding

## 22.1 Why Database Optimization?

As an application grows, data volume and user traffic increase.

A single database server may become a bottleneck.

Different techniques are used to improve database capacity and performance.

## 22.2 Vertical Scaling (Scale-Up)

Vertical scaling means increasing the hardware capacity of an existing database server.

Example:

```text
Before:
4 CPU
16 GB RAM

After:
16 CPU
64 GB RAM
```

The architecture remains the same; only the server capacity increases.

**Advantages:**
- Simple to implement.
- Fewer application changes.
- Easy to manage initially.

**Disadvantages:**
- Can be expensive.
- Hardware has limits.
- One server may remain a single point of failure.

## 22.3 Horizontal Scaling (Scale-Out)

Horizontal scaling means adding more servers or machines to distribute the workload.

```text
           Application
                |
       +--------+--------+
       |        |        |
       v        v        v
     Server 1 Server 2 Server 3
```

**Advantages:**
- Handles more traffic.
- Adds capacity by adding machines.
- Can improve availability.

**Disadvantages:**
- More complex.
- Requires workload and data distribution.
- Network communication adds overhead.

## 22.4 Replication

Replication maintains copies of the same data on multiple database servers.

A common design uses:

- Primary database for writes.
- Replica databases for reads.

### Replication Lag

Replication lag is the delay between a change being made on the primary database and becoming available on a replica.

During this delay, the replica may return older data.

## 22.5 Partitioning

Partitioning divides a large table into smaller logical pieces called partitions.

It can make large tables easier to manage and improve queries that access only relevant partitions.

## 22.6 Horizontal Partitioning

Horizontal partitioning divides a table by rows.

Each partition contains a subset of the table's rows.

Example:

```text
Students Table
      |
      +------------------+
      |                  |
      v                  v
Students 1-1000    Students 1001-2000
```

The columns remain the same, but the rows are divided.

## 22.7 Vertical Partitioning

Vertical partitioning divides a table by columns.

Different groups of columns are stored separately, usually with a common key used to associate the records.

Example:

```text
Student Basic
-------------
Student_ID
Name

Student Details
---------------
Student_ID
Address
Phone
```

## 22.8 Horizontal vs Vertical Partitioning

| Horizontal Partitioning | Vertical Partitioning |
|---|---|
| Divides rows | Divides columns |
| Same columns in partitions | Different column groups |
| Each partition stores some records | Each partition stores some attributes |
| Useful for distributing large datasets | Useful for separating frequently and rarely accessed columns |

## 22.9 Sharding

Sharding is a form of horizontal data partitioning in which data is distributed across multiple independent database servers or machines.

Each server is called a shard.

Example:

```text
             Users
               |
          Shard Router
               |
       +-------+-------+
       |       |       |
       v       v       v
    Shard 1 Shard 2 Shard 3
```

Each shard stores only a portion of the total data.

## 22.10 Partitioning vs Sharding

| Partitioning | Sharding |
|---|---|
| Divides a dataset into smaller parts | Distributes data parts across separate servers |
| Can happen within one database server | Commonly involves multiple database servers |
| Helps manage large tables | Helps distribute storage and workload |
| Does not always require distributed infrastructure | Is a distributed data architecture |

## 22.11 Challenges of Sharding

- Choosing a good shard key.
- Rebalancing data.
- Cross-shard queries.
- Maintaining data consistency.
- Handling failures across shards.

---

# Chapter 23 — Database Scaling Patterns

## 23.1 What is Database Scaling?

Database scaling is the process of improving a database system so that it can handle increasing users, data and read/write requests.

## 23.2 Scaling Progression

A database is generally optimized first before introducing more complex scaling methods.

```text
Database
   |
   v
Query Optimization
   |
   v
Connection Pooling
   |
   v
Vertical Scaling
   |
   v
Read/Write Separation
   |
   v
Partitioning / Sharding
   |
   v
Multiple Data Centers
```

## 23.3 Query Optimization

Query optimization improves existing SQL queries to reduce unnecessary work.

Common techniques:
- Use appropriate indexes.
- Avoid unnecessary columns.
- Avoid unnecessary queries.
- Use suitable JOINs.
- Analyze slow queries.
- Use caching where appropriate.

## 23.4 Connection Pooling

Connection pooling maintains a reusable group of database connections.

Without pooling, every request may create a new connection.

With pooling, an application can reuse existing connections.

```text
Application Requests
        |
        v
 Connection Pool
   /    |    \
  v     v     v
 DB Connection
```

**Advantages:**
- Reduces connection creation overhead.
- Reuses existing connections.
- Handles concurrent requests more efficiently.
- Helps control the number of active connections.

## 23.5 Vertical Scaling

Increasing the resources of one database server.

Examples:
- More CPU.
- More RAM.
- Faster SSD.
- Better network capacity.

## 23.6 CQRS

CQRS stands for **Command Query Responsibility Segregation**.

It separates operations that change data from operations that read data.

- **Command:** Changes data.
- **Query:** Reads data.

Conceptual architecture:

```text
          Application
               |
       +-------+-------+
       |               |
       v               v
  Command Model    Query Model
   (Writes)         (Reads)
       |               |
       v               v
  Write Storage    Read Storage
```

**Advantages:**
- Read and write workloads can be optimized separately.
- Different scaling strategies can be used.
- Useful for systems with different read/write requirements.

**Disadvantages:**
- More architectural complexity.
- Data synchronization may be required.
- Read models may temporarily contain stale data.

## 23.7 Multi-Primary Replication

Multi-primary replication allows more than one database node to accept write operations.

Changes are replicated between nodes.

**Advantages:**
- Multiple nodes can accept writes.
- Can support geographically distributed systems.
- May improve availability.

**Challenges:**
- Write conflicts.
- Data consistency.
- Replication management.
- Complex failure handling.

## 23.8 Partitioning by Functionality

Different application modules can own separate databases according to their responsibilities.

Example:

```text
Application
    |
    +----------+-----------+
    |          |           |
    v          v           v
 User DB   Order DB   Product DB
```

This separates business data by functionality.

## 23.9 Multiple Data Centers

A system can operate across multiple geographic data centers.

This can improve availability and reduce latency for geographically distributed users.

**Challenges:**
- Network latency.
- Data replication.
- Conflict resolution.
- Failure recovery.
- Data consistency.

## 23.10 Scaling Patterns Summary

| Technique | Main Purpose |
|---|---|
| Query Optimization | Improve query efficiency |
| Connection Pooling | Reuse database connections |
| Vertical Scaling | Increase server resources |
| Replication | Maintain copies of data |
| CQRS | Separate read and write responsibilities |
| Multi-Primary | Allow multiple write nodes |
| Partitioning | Divide large tables |
| Sharding | Distribute data across servers |
| Multiple Data Centers | Support geographic distribution and availability |

---

# PART 5 — POSTGRESQL

# Chapter 24 — Introduction to PostgreSQL

## 24.1 What is PostgreSQL?

PostgreSQL is a free and open-source Object-Relational Database Management System (ORDBMS) used to store, manage and retrieve data.

It uses SQL to communicate with databases and also provides PostgreSQL-specific features.

## 24.2 SQL vs PostgreSQL

**SQL:** Structured Query Language, used to communicate with relational databases.

**PostgreSQL:** A database management system that understands and executes SQL.

```text
SQL = Language
PostgreSQL = Database Management System
```

Other database systems that use SQL include MySQL, Oracle and SQL Server.

## 24.3 PostgreSQL vs MySQL

| Feature | MySQL | PostgreSQL |
|---|---|---|
| Type | RDBMS | ORDBMS |
| Default Port | 3306 | 5432 |
| SQL Support | Yes | Yes |
| JSON Support | Yes | Yes |
| JSONB | No direct equivalent | Yes |
| Native Arrays | Limited | Yes |
| Transactions | Yes | Yes |
| GUI Tool | MySQL Workbench | pgAdmin |
| CLI Tool | mysql | psql |

## 24.4 PostgreSQL Server, Database and Schema

**Server:** Manages PostgreSQL databases and client connections.

**Database:** A logical container for database objects and data.

**Schema:** A namespace used to organize database objects inside a database.

Default schema: `public`

```text
PostgreSQL Server
       |
       v
    Database
       |
       v
     Schema
       |
       +---- Tables
       +---- Views
       +---- Indexes
       +---- Functions
```

## 24.5 PostgreSQL Tools

### pgAdmin

pgAdmin is a graphical tool used to manage PostgreSQL.

Features:
- Create databases.
- Create tables.
- Execute SQL queries.
- Manage users and permissions.
- View database objects.
- Analyze queries.

### psql

psql is a command-line client used to connect to PostgreSQL and execute SQL commands.

Default port: `5432`

Important psql commands:

| Command | Purpose |
|---|---|
| `\l` | List databases |
| `\c college` | Connect to a database |
| `\dt` | List tables |
| `\d students` | Describe a table |
| `\du` | List roles/users |
| `\q` | Exit psql |

Commands beginning with `\` are psql meta-commands, not standard SQL statements.

## 24.6 PostgreSQL Features

- Open-source.
- Strong transaction support.
- MVCC-based concurrency control.
- Powerful indexing.
- JSON and JSONB.
- Native arrays.
- Custom data types.
- Extensions.
- Replication support.
- Full-text search.

---

# Chapter 25 — PostgreSQL Basics and Data Types

## 25.1 PostgreSQL Data Types

A data type defines the kind of value that can be stored in a column.

| Data Type | Purpose |
|---|---|
| INTEGER / INT | Whole numbers |
| BIGINT | Large whole numbers |
| NUMERIC | Exact numeric values |
| DECIMAL | Exact decimal values |
| VARCHAR | Variable-length text with a limit |
| TEXT | Variable-length text |
| BOOLEAN | TRUE or FALSE |
| DATE | Date |
| TIME | Time |
| TIMESTAMP | Date and time |
| UUID | Unique identifier |
| JSON | JSON data |
| JSONB | Binary-form JSON data |
| ARRAY | Multiple values of the same element type |

## 25.2 PostgreSQL Basic Operations

**Create Database:**

```sql
CREATE DATABASE college;
```

**Create Table:**

```sql
CREATE TABLE students (
    id INT,
    name VARCHAR(50),
    age INT
);
```

**Insert:**

```sql
INSERT INTO students
VALUES (1, 'Aman', 20);
```

**Select:**

```sql
SELECT * FROM students;
```

**Update:**

```sql
UPDATE students
SET age = 21
WHERE id = 1;
```

**Delete:**

```sql
DELETE FROM students
WHERE id = 1;
```

## 25.3 PostgreSQL-Specific Data Types

### JSON

JSON stores data in JSON format.

Example:

```sql
CREATE TABLE users (
    id INT,
    details JSON
);
```

### JSONB

JSONB stores JSON in a decomposed binary format.

It supports efficient processing and indexing.

### Arrays

PostgreSQL supports native array columns.

Example:

```sql
CREATE TABLE students (
    id INT,
    skills TEXT[]
);
```

A student can store multiple skills in one array value.

### UUID

UUID stands for Universally Unique Identifier.

It is a 128-bit identifier used to identify records.

Example:

```text
550e8400-e29b-41d4-a716-446655440000
```

UUIDs are useful in distributed systems where different services generate IDs independently.

### Custom Data Types

PostgreSQL allows developers to define custom data types, including ENUM types, composite types and domains.

---

# Chapter 26 — PostgreSQL Constraints, Identity and UUID

## 26.1 What are Constraints?

Constraints are rules applied to table columns to maintain data accuracy and consistency.

Important constraints:
- PRIMARY KEY
- UNIQUE
- NOT NULL
- DEFAULT
- CHECK
- FOREIGN KEY

## 26.2 PRIMARY KEY

Uniquely identifies each row.

Rules:
- Values must be unique.
- Cannot contain NULL.
- A table normally has one primary key constraint.

```sql
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);
```

## 26.3 UNIQUE

Prevents duplicate values in a column or combination of columns.

```sql
CREATE TABLE users (
    id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE
);
```

## 26.4 NOT NULL

Ensures that a column must contain a non-NULL value.

```sql
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);
```

## 26.5 DEFAULT

Provides an automatic value when no value is supplied for the column.

```sql
CREATE TABLE students (
    id INT,
    city VARCHAR(50) DEFAULT 'Ahmedabad'
);
```

## 26.6 CHECK

Ensures that a value satisfies a specified condition.

```sql
CREATE TABLE students (
    id INT,
    age INT CHECK (age >= 18)
);
```

## 26.7 FOREIGN KEY

Maintains a relationship between two tables by referring to a key in another table.

```sql
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50)
);

CREATE TABLE students (
    id INT PRIMARY KEY,
    dept_id INT REFERENCES departments(dept_id)
);
```

## 26.8 SERIAL

SERIAL is a PostgreSQL-specific convenience type used to generate automatic integer values using a sequence.

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50)
);
```

## 26.9 IDENTITY

IDENTITY is the modern SQL-standard approach supported by PostgreSQL for automatically generated numeric values.

```sql
CREATE TABLE students (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(50)
);
```

## 26.10 SERIAL vs IDENTITY

| SERIAL | IDENTITY |
|---|---|
| Older PostgreSQL approach | Modern approach |
| Uses a sequence internally | Uses a sequence internally |
| PostgreSQL-specific convenience feature | More closely follows SQL standards |
| Common in older projects | Preferred for new projects |

## 26.11 UUID

UUID stands for Universally Unique Identifier.

It is a 128-bit identifier.

UUID example:

```text
550e8400-e29b-41d4-a716-446655440000
```

UUIDs are useful when multiple services or servers independently create records.

## 26.12 UUID vs SERIAL

| UUID | SERIAL |
|---|---|
| 128-bit identifier | Automatically generated integer |
| Very low probability of collision | Unique within the relevant sequence/table |
| Useful in distributed systems | Simple for local database records |
| Larger storage size | Smaller storage size |

## 26.13 Why UUID is Useful in Microservices

Suppose Auth Service, Product Service and Order Service generate records independently.

Using simple numeric IDs can produce the same number in different services.

UUIDs make it easier to create globally unique identifiers without coordinating a single numeric sequence.

---

# Chapter 27 — SQL Features and PostgreSQL-Specific Features

SQL is a language, while PostgreSQL is a DBMS that supports SQL and adds its own features.

## 27.1 Standard SQL Features

The following commands are standard SQL concepts and are supported by PostgreSQL:

- SELECT
- INSERT
- UPDATE
- DELETE
- WHERE
- JOIN
- GROUP BY
- HAVING
- CASE
- COALESCE
- Views
- Transactions
- Constraints

## 27.2 RETURNING

PostgreSQL allows INSERT, UPDATE and DELETE to return affected rows directly.

```sql
INSERT INTO students (name)
VALUES ('Aman')
RETURNING *;
```

**Use:** Avoids the need for a separate query to retrieve the affected row.

## 27.3 LIKE vs ILIKE

**LIKE:** Performs pattern matching.

**ILIKE:** PostgreSQL-specific case-insensitive pattern matching.

```sql
SELECT *
FROM students
WHERE name ILIKE 'aman';
```

## 27.4 COALESCE

COALESCE returns the first non-NULL value from its arguments.

```sql
SELECT COALESCE(NULL, NULL, 'Available');
```

Result: `Available`

It is part of standard SQL and is supported by PostgreSQL.

## 27.5 CASE

CASE provides conditional logic inside SQL queries.

```sql
SELECT
    name,
    CASE
        WHEN age >= 18 THEN 'Adult'
        ELSE 'Minor'
    END AS category
FROM students;
```

## 27.6 UPSERT and ON CONFLICT

UPSERT means inserting a record or updating an existing record when a conflict occurs.

PostgreSQL supports this using `ON CONFLICT`.

```sql
INSERT INTO users (email, name)
VALUES ('aman@example.com', 'Aman')
ON CONFLICT (email)
DO UPDATE SET name = EXCLUDED.name;
```

`DO NOTHING` can be used when the conflicting row should simply be ignored.

## 27.7 JSON vs JSONB

| JSON | JSONB |
|---|---|
| Stores JSON text representation | Stores decomposed binary representation |
| Preserves input formatting details such as whitespace | Does not preserve the original formatting |
| Generally suitable for storing JSON text | Generally better for processing and indexing |
| Has JSON operators | Has JSON operators and indexing support |

## 27.8 Arrays

PostgreSQL supports native arrays.

Example:

```sql
CREATE TABLE students (
    id INT,
    skills TEXT[]
);
```

A single row can store multiple values in the skills column.

## 27.9 ENUM

ENUM is a custom data type with a fixed set of allowed values.

Example:

```sql
CREATE TYPE order_status AS ENUM (
    'pending',
    'shipped',
    'delivered'
);
```

It is useful when a column should accept only predefined values.

## 27.10 Range Types

Range types represent a range of values.

They can be useful for:
- Date ranges.
- Numeric ranges.
- Time ranges.

Example concept: A booking period from one date to another.

## 27.11 Views

A view is a virtual table based on a query.

It displays data from underlying tables.

## 27.12 Materialized Views

A materialized view stores the result of a query physically.

Unlike a normal view, it contains stored result data and must be refreshed to reflect changes in the underlying data.

**Advantages:**
- Can improve performance for expensive read queries.
- Useful for reports and analytics.

**Disadvantages:**
- Requires storage.
- Data can become stale until refreshed.
- Refreshing creates maintenance overhead.

## 27.13 Functions

A function is a reusable database program that can accept parameters and return a value or result.

In PostgreSQL, functions are commonly called using SELECT.

## 27.14 PL/pgSQL

PL/pgSQL is PostgreSQL's procedural language.

It supports:
- Variables.
- Conditions.
- Loops.
- Exception handling.
- SQL statements.
- Functions and procedures.

## 27.15 PostgreSQL Index Types

PostgreSQL supports different index types.

| Index Type | Purpose |
|---|---|
| B-tree | General-purpose equality and range searches |
| Hash | Equality comparisons |
| GiST | Generalized search structures, including spatial and range-related use cases |
| SP-GiST | Space-partitioned search structures |
| GIN | Efficient searching of composite values such as arrays and JSONB |
| BRIN | Efficient indexing of very large tables whose values correlate with physical row order |

## 27.16 Partial Index

A partial index is created only for rows satisfying a condition.

Example:

```sql
CREATE INDEX active_users_idx
ON users(id)
WHERE active = TRUE;
```

It can reduce index size when only a subset of rows is important for queries.

## 27.17 Expression Index

An expression index is created on the result of an expression or function.

Example:

```sql
CREATE INDEX users_lower_email_idx
ON users(LOWER(email));
```

It can improve queries that search using the same expression.

## 27.18 Full-Text Search

Full-text search allows efficient searching of words and phrases in large text fields.

PostgreSQL provides full-text search features such as:
- `tsvector`
- `tsquery`
- `to_tsvector()`
- `to_tsquery()`

## 27.19 Extensions

Extensions add extra functionality to PostgreSQL.

Examples:
- PostGIS: Geographic and spatial data.
- pg_trgm: Trigram-based text similarity and searching.
- pgcrypto: Cryptographic functions.

## 27.20 DISTINCT ON

DISTINCT ON is a PostgreSQL feature that returns the first row for each group of specified expressions, based on the ORDER BY clause.

It is useful for selecting one preferred row per group.

## 27.21 MVCC

MVCC stands for Multi-Version Concurrency Control.

It is a technique that allows database readers and writers to work concurrently by maintaining multiple versions of rows.

It helps:
- Reduce blocking between readers and writers.
- Maintain consistent snapshots.
- Improve concurrency.

## 27.22 VACUUM

VACUUM is a PostgreSQL maintenance operation that reclaims space occupied by dead row versions and makes that space reusable.

It is important because PostgreSQL's MVCC creates old row versions during updates and deletes.

`VACUUM FULL` can compact a table more aggressively but requires additional locking and resources.

## 27.23 Important PostgreSQL Features Summary

| Feature | Meaning |
|---|---|
| RETURNING | Returns affected rows |
| ILIKE | Case-insensitive pattern matching |
| ON CONFLICT | Handles insert conflicts / UPSERT |
| JSONB | Binary JSON storage |
| Arrays | Multiple values in one column |
| UUID | 128-bit unique identifier |
| ENUM | Fixed set of allowed values |
| Materialized View | Stored query result |
| PL/pgSQL | PostgreSQL procedural language |
| GIN | Useful for arrays and JSONB |
| Partial Index | Index on selected rows |
| Expression Index | Index on a calculated expression |
| Full-Text Search | Search text efficiently |
| Extensions | Add database functionality |
| MVCC | Multi-version concurrency control |
| VACUUM | Cleans up dead row versions |

---

# Chapter 28 — PostgreSQL Date and Time

## 28.1 Date

DATE stores a calendar date.

Example:

```text
2026-06-20
```

## 28.2 TIME

TIME stores a time of day.

Example:

```text
14:30:00
```

## 28.3 TIMESTAMP

TIMESTAMP stores both date and time.

Format:

```text
YYYY-MM-DD HH:MM:SS
```

Example:

```text
2026-06-20 14:30:00
```

## 28.4 NOW()

NOW() returns the current date and time according to the PostgreSQL transaction timestamp.

```sql
SELECT NOW();
```

## 28.5 CURRENT_TIMESTAMP

CURRENT_TIMESTAMP also returns the current transaction timestamp.

```sql
SELECT CURRENT_TIMESTAMP;
```

## 28.6 INTERVAL

INTERVAL represents a duration of time.

It can be added to or subtracted from a date or timestamp.

Examples:

```sql
SELECT NOW() + INTERVAL '7 days';

SELECT NOW() - INTERVAL '1 month';

SELECT NOW() + INTERVAL '2 years';
```

Other supported units include hours, minutes and seconds.

## 28.7 EXTRACT()

EXTRACT() retrieves a specific part of a date or timestamp.

Syntax:

```sql
EXTRACT(field FROM timestamp);
```

Examples:

```sql
SELECT EXTRACT(YEAR FROM NOW());

SELECT EXTRACT(MONTH FROM NOW());

SELECT EXTRACT(DAY FROM NOW());
```

Common fields:

| Field | Meaning |
|---|---|
| YEAR | Year |
| MONTH | Month |
| DAY | Day of month |
| HOUR | Hour |
| MINUTE | Minute |
| SECOND | Second |
| DOW | Day of week |
| DOY | Day of year |

PostgreSQL DOW values:

```text
0 = Sunday
1 = Monday
2 = Tuesday
...
6 = Saturday
```

## 28.8 TO_CHAR()

TO_CHAR() converts a date or timestamp into formatted text.

Syntax:

```sql
TO_CHAR(value, 'format');
```

Example:

```sql
SELECT TO_CHAR(
    NOW(),
    'YYYY-MM-DD HH24:MI:SS'
);
```

Common format patterns:

| Pattern | Meaning |
|---|---|
| YYYY | Four-digit year |
| MM | Month number |
| DD | Day |
| HH24 | Hour in 24-hour format |
| MI | Minutes |
| SS | Seconds |
| Mon | Abbreviated month name |
| Day | Day name |

## 28.9 Date and Time Functions Summary

| Function / Type | Purpose |
|---|---|
| DATE | Stores date |
| TIME | Stores time |
| TIMESTAMP | Stores date and time |
| NOW() | Current transaction timestamp |
| CURRENT_TIMESTAMP | Current transaction timestamp |
| INTERVAL | Represents time duration |
| EXTRACT() | Extracts a date/time part |
| TO_CHAR() | Formats date/time as text |

---

# Chapter 29 — Common Table Expressions (CTE)

## 29.1 What is a CTE?

CTE stands for Common Table Expression.

A CTE is a temporary named result set created using the WITH clause and used within a single SQL statement.

It helps make complex queries easier to read and organize.

## 29.2 Basic Syntax

```sql
WITH cte_name AS (
    SELECT ...
)
SELECT *
FROM cte_name;
```

## 29.3 Basic Example

```sql
WITH order_data AS (
    SELECT *
    FROM orders
)
SELECT *
FROM order_data;
```

Here, `order_data` is the name of the CTE.

## 29.4 CTE with WHERE

A CTE can filter rows before the final query.

```sql
WITH recent_orders AS (
    SELECT *
    FROM orders
    WHERE year = 2026
)
SELECT *
FROM recent_orders;
```

## 29.5 CTE with Calculations

A CTE can calculate additional values.

```sql
WITH order_data AS (
    SELECT
        customer_name,
        amount,
        amount * 0.18 AS tax
    FROM orders
)
SELECT *
FROM order_data;
```

## 29.6 CTE with Aggregation

A CTE can use aggregate functions and GROUP BY.

```sql
WITH customer_total AS (
    SELECT
        customer_name,
        SUM(amount) AS total_amount
    FROM orders
    GROUP BY customer_name
)
SELECT *
FROM customer_total;
```

## 29.7 CTE with HAVING

```sql
WITH customer_total AS (
    SELECT
        customer_name,
        SUM(amount) AS total_amount
    FROM orders
    GROUP BY customer_name
    HAVING SUM(amount) > 5000
)
SELECT *
FROM customer_total;
```

## 29.8 CTE with JOIN

A CTE can be joined with another table.

```sql
WITH customer_orders AS (
    SELECT
        customer_id,
        SUM(amount) AS total_amount
    FROM orders
    GROUP BY customer_id
)
SELECT
    c.name,
    co.total_amount
FROM customers c
JOIN customer_orders co
ON c.customer_id = co.customer_id;
```

## 29.9 Multiple CTEs

Multiple CTEs can be defined using commas.

```sql
WITH
order_data AS (
    SELECT *
    FROM orders
    WHERE year = 2026
),
high_orders AS (
    SELECT *
    FROM order_data
    WHERE amount > 5000
)
SELECT *
FROM high_orders;
```

## 29.10 CTE vs Subquery

| CTE | Subquery |
|---|---|
| Uses WITH clause | Written inside another query |
| Has a named result set | Usually uses an inline query |
| Can improve readability | Can be shorter for simple conditions |
| Multiple CTEs can be chained | Nested subqueries can become difficult to read |

## 29.11 CTE with UPDATE and DELETE

CTEs can also be used with data modification statements in PostgreSQL.

They can help organize intermediate results used by UPDATE or DELETE statements.

## 29.12 Advantages of CTE

- Improves query readability.
- Separates complex logic into named parts.
- Supports multiple intermediate result sets.
- Useful for recursive queries.
- Can simplify complex reporting queries.

---

# Chapter 30 — Stored Procedures and Functions

## 30.1 What is a Stored Procedure?

A stored procedure is a set of SQL or procedural statements stored inside the database.

It can be executed whenever required.

It helps reuse database logic instead of repeatedly writing the same statements.

## 30.2 Why Use Stored Procedures?

- Reuse database logic.
- Reduce repeated SQL code.
- Centralize business operations.
- Support parameters.
- Can contain multiple SQL statements.
- Can improve organization and permission management.

## 30.3 What is a Function?

A function is a reusable database program that accepts parameters and returns a value or result.

In PostgreSQL, functions are commonly called using SELECT.

## 30.4 Procedure vs Function

| Procedure | Function |
|---|---|
| Created using CREATE PROCEDURE | Created using CREATE FUNCTION |
| Executed using CALL | Commonly executed using SELECT |
| Does not directly return a function result in the same way | Must define a return type |
| Useful for performing operations | Useful for calculations and returning results |
| Can perform multiple statements | Can perform multiple statements |

## 30.5 PL/pgSQL

PL/pgSQL is PostgreSQL's procedural language.

It supports:
- Variables.
- Conditions.
- Loops.
- SQL statements.
- Exception handling.
- Parameters.
- Functions and procedures.

## 30.6 Example of a Stored Procedure

```sql
CREATE OR REPLACE PROCEDURE add_student(
    p_name VARCHAR,
    p_course VARCHAR,
    p_marks INT
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO students(student_name, course, marks)
    VALUES (p_name, p_course, p_marks);
END;
$$;
```

Execute:

```sql
CALL add_student('Aman', 'Python', 85);
```

## 30.7 Example of a Function

```sql
CREATE OR REPLACE FUNCTION get_student_count()
RETURNS INT
LANGUAGE SQL
AS $$
    SELECT COUNT(*)::INT
    FROM students;
$$;
```

Call:

```sql
SELECT get_student_count();
```

## 30.8 CRUD Using Stored Logic

CRUD stands for:

- Create.
- Read.
- Update.
- Delete.

Stored procedures and functions can be used to implement these operations.

Examples:
- Procedure to insert a student.
- Function to return all students.
- Function to return one student.
- Procedure to update marks.
- Procedure to delete a student.

## 30.9 Important PostgreSQL Points

- Procedures are created using CREATE PROCEDURE.
- Procedures are executed using CALL.
- Functions are created using CREATE FUNCTION.
- Functions are commonly executed using SELECT.
- Parameters allow values to be passed into stored logic.
- PL/pgSQL provides programming logic inside PostgreSQL.

---

# Chapter 31 — Window Functions

## 31.1 What is a Window Function?

A window function performs calculations across a set of related rows without combining those rows into a single result row.

Unlike GROUP BY, a window function keeps the original rows in the result.

## 31.2 Basic Syntax

```sql
function() OVER (
    PARTITION BY column
    ORDER BY column
)
```

## 31.3 AVG() as a Window Function

```sql
SELECT
    student_name,
    marks,
    AVG(marks) OVER() AS average_marks
FROM students;
```

Every student remains in the result, and the overall average is displayed alongside each student.

## 31.4 GROUP BY vs Window Function

| GROUP BY | Window Function |
|---|---|
| Groups rows together | Calculates across related rows |
| Usually reduces the number of rows | Keeps original rows |
| Returns one result per group | Can return a calculated value for each row |

## 31.5 PARTITION BY

PARTITION BY divides rows into separate groups or windows for calculations.

Example:

```sql
SELECT
    student_name,
    course,
    marks,
    AVG(marks) OVER(
        PARTITION BY course
    ) AS course_average
FROM students;
```

Each course gets its own calculation.

## 31.6 ROW_NUMBER()

ROW_NUMBER() assigns a unique sequential number to each row within a window.

```sql
SELECT
    student_name,
    marks,
    ROW_NUMBER() OVER(
        ORDER BY marks DESC
    ) AS row_number
FROM students;
```

## 31.7 RANK()

RANK() assigns the same rank to equal values but leaves gaps in the following ranks.

Example:

```text
Marks: 90, 90, 80, 70

Ranks: 1, 1, 3, 4
```

## 31.8 DENSE_RANK()

DENSE_RANK() assigns the same rank to equal values but does not leave gaps.

Example:

```text
Marks: 90, 90, 80, 70

Ranks: 1, 1, 2, 3
```

## 31.9 RANK vs DENSE_RANK vs ROW_NUMBER

| ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|
| Gives every row a unique number | Equal values get equal rank | Equal values get equal rank |
| No duplicate numbers | May leave gaps | Does not leave gaps |
| Example: 1, 2, 3, 4 | Example: 1, 1, 3, 4 | Example: 1, 1, 2, 3 |

## 31.10 LAG()

LAG() accesses a value from a previous row in the window.

```sql
SELECT
    student_name,
    marks,
    LAG(marks) OVER(
        ORDER BY student_id
    ) AS previous_marks
FROM students;
```

## 31.11 LEAD()

LEAD() accesses a value from the next row in the window.

```sql
SELECT
    student_name,
    marks,
    LEAD(marks) OVER(
        ORDER BY student_id
    ) AS next_marks
FROM students;
```

## 31.12 Important Window Functions

| Function | Purpose |
|---|---|
| ROW_NUMBER() | Assigns unique row numbers |
| RANK() | Assigns ranks with gaps |
| DENSE_RANK() | Assigns ranks without gaps |
| LAG() | Accesses previous row's value |
| LEAD() | Accesses next row's value |
| SUM() | Calculates window total |
| AVG() | Calculates window average |
| COUNT() | Counts rows in a window |
| MAX() | Finds maximum value |
| MIN() | Finds minimum value |

## 31.13 PARTITION BY with ORDER BY

```sql
SELECT
    student_name,
    course,
    marks,
    ROW_NUMBER() OVER(
        PARTITION BY course
        ORDER BY marks DESC
    ) AS row_number
FROM students;
```

Meaning:

- PARTITION BY course creates a separate window for each course.
- ORDER BY marks DESC sorts students within each course.
- ROW_NUMBER() assigns a unique number within each course.

---

# Chapter 32 — Connecting PostgreSQL with Node.js: Important Concepts

## 32.1 Why Connect PostgreSQL with Node.js?

Node.js can communicate with PostgreSQL to build backend applications and REST APIs.

The backend receives client requests, executes database queries and returns responses.

## 32.2 Main Technologies

| Technology | Purpose |
|---|---|
| Node.js | Runs backend JavaScript |
| Express.js | Creates server and REST APIs |
| PostgreSQL | Stores application data |
| pg | PostgreSQL client library for Node.js |
| dotenv | Loads environment variables |
| Postman | Tests APIs |

## 32.3 Basic Architecture

```text
Client / Postman
       |
       v
Express Server
       |
       v
Route Handler
       |
       v
Node.js + pg
       |
       v
PostgreSQL
       |
       v
JSON Response
```

## 32.4 PostgreSQL Connection Pool

A connection pool manages reusable database connections.

Instead of creating a new database connection for every request, the application can reuse connections from the pool.

**Advantages:**
- Reduces connection creation overhead.
- Improves resource management.
- Supports concurrent requests.
- Limits the number of open database connections.

## 32.5 Environment Variables

Environment variables store configuration values such as:

- Database host.
- Database port.
- Database name.
- Database username.
- Database password.
- JWT secret.

They keep sensitive configuration out of source code.

The `.env` file should not be committed to GitHub.

## 32.6 Parameterized Queries

Parameterized queries pass values separately from SQL query text.

Example:

```javascript
pool.query(
    "SELECT * FROM students WHERE id = $1",
    [studentId]
);
```

Here `$1` represents the first supplied value.

**Advantages:**
- Helps prevent SQL injection.
- Separates query structure from user-provided data.
- Makes queries safer.

## 32.7 REST API Methods

| HTTP Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create data |
| PUT | Replace/update a resource |
| PATCH | Partially update a resource |
| DELETE | Remove data |

## 32.8 Express JSON Middleware

```javascript
app.use(express.json());
```

This middleware parses incoming JSON request bodies and makes the parsed data available through `req.body`.

## 32.9 JWT Authentication

JWT stands for JSON Web Token.

It is used to securely represent claims about a user between a client and server.

Typical flow:

```text
User Login
    |
    v
Server Verifies Credentials
    |
    v
JWT Token Generated
    |
    v
Client Stores Token
    |
    v
Client Sends Token
    |
    v
JWT Middleware Verifies Token
    |
    v
Protected API
```

## 32.10 Authentication Middleware

Authentication middleware checks whether a request contains a valid token before allowing access to a protected route.

Important operations:

- Read the Authorization header.
- Check for the Bearer token.
- Extract the token.
- Verify the token using the secret.
- Attach decoded user information to the request.
- Call next() when valid.
- Reject invalid or expired tokens.

## 32.11 bcrypt

bcrypt is a library used for password hashing.

It helps store passwords securely instead of storing plain-text passwords.

Important functions:
- `bcrypt.hash()` — creates a password hash.
- `bcrypt.compare()` — compares a submitted password with the stored hash.

## 32.12 Important Security Points

- Never store plain-text passwords.
- Never expose database credentials.
- Use parameterized queries.
- Keep JWT secrets private.
- Validate user input.
- Do not return password hashes in API responses.
- Use HTTPS in production.

---

# PART 6 — MICROSERVICES

# Chapter 33 — Monolithic Architecture vs Microservices

## 33.1 What is Software Architecture?

Software architecture defines how an application is organized, how its components communicate and how responsibilities are divided.

Two common approaches are:

1. Monolithic Architecture.
2. Microservices Architecture.

## 33.2 Monolithic Architecture

A monolithic application contains multiple modules inside a single application, which is generally built and deployed as one unit.

Example: An e-commerce application with:

- Authentication.
- Products.
- Orders.
- Payments.

All modules run inside the same backend application.

### Architecture

```text
             Frontend
                |
                v
        Backend Application
        +------------------+
        | Auth Module      |
        | Product Module   |
        | Order Module     |
        | Payment Module   |
        +------------------+
                |
                v
             Database
```

### Advantages

- Simple to develop initially.
- Easier to deploy initially.
- Easier debugging in a single process.
- Modules can communicate through function calls.
- Less infrastructure is required.

### Disadvantages

- Application can become difficult to maintain as it grows.
- Individual modules are harder to deploy independently.
- Scaling one feature may require scaling the entire application.
- A serious application failure can affect multiple features.

## 33.3 Microservices Architecture

Microservices architecture divides an application into multiple independently runnable services.

Each service handles a specific business responsibility.

Example:
- Auth Service.
- Product Service.
- Order Service.
- Payment Service.

### Architecture

```text
                 Frontend
                    |
                    v
               API Gateway
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
    Auth Service Product Service Order Service
        |           |           |
        v           v           v
      Auth DB    Product DB    Order DB
```

Each service can have its own database, logic, configuration and deployment.

### Advantages

- Independent deployment.
- Independent scaling.
- Better separation of business responsibilities.
- Different teams can work on different services.
- Failures can sometimes be isolated.

### Disadvantages

- More infrastructure complexity.
- Network communication can fail.
- Network latency can increase response time.
- Debugging distributed requests is harder.
- Data consistency across services needs careful handling.
- Monitoring and deployment become more complex.

## 33.4 Monolith vs Microservices

| Feature | Monolithic | Microservices |
|---|---|---|
| Application | Single application | Multiple services |
| Deployment | Usually together | Independently |
| Communication | Function calls within the application | HTTP, gRPC or messaging |
| Scaling | Usually entire application | Individual services |
| Database | Often shared | Preferably owned by each service |
| Complexity | Lower initially | Higher operational complexity |
| Best suited for | Small and medium applications | Systems needing independent scaling and deployment |

## 33.5 When to Use Monolithic Architecture

- Small projects.
- Small development teams.
- Simple requirements.
- Fast initial development.
- Limited infrastructure.

## 33.6 When to Use Microservices

- Large applications.
- Independent deployment is important.
- Different services have different scaling requirements.
- Teams own separate business capabilities.
- Distributed architecture can be managed effectively.

**Important:** Microservices are not automatically faster or better. They introduce additional complexity and should be used when their benefits justify that complexity.

---

# Chapter 34 — Microservices Setup and Architecture

## 34.1 Independent Services

Each microservice is an independent application responsible for a specific business function.

Example:

| Service | Responsibility |
|---|---|
| Auth Service | Registration and login |
| Product Service | Product management |
| Order Service | Order management |
| Notification Service | Notifications |

## 34.2 Independent Ports

Each service can run on a different port when services are running on the same computer.

Example:

| Service | Port |
|---|---:|
| Auth Service | 4001 |
| Product Service | 4002 |
| Order Service | 4003 |

This allows services to run independently.

## 34.3 Database Ownership

Each service should own its business data and control access to it.

Example:

```text
Auth Service
     |
     v
  Auth DB

Product Service
     |
     v
 Product DB

Order Service
     |
     v
  Order DB
```

This is known as database-per-service architecture.

A service should not directly modify another service's database.

Instead, services communicate through APIs or messages.

## 34.4 Independent Deployment

Independent deployment means one service can be updated and deployed without deploying every other service, provided its dependencies and API contracts remain compatible.

## 34.5 Environment Variables

Each service can have its own environment configuration.

Examples:
- PORT.
- Database connection string.
- Database credentials.
- JWT secret.
- RabbitMQ URL.

Secrets must not be uploaded to public repositories.

## 34.6 Health Check

A health-check endpoint reports whether a service is running and whether its important dependencies are available.

Example:

```text
GET /health
```

A service may report:
- Service status.
- Database connection status.
- Dependency status.

---

# Chapter 35 — Microservices Implementation and Service Communication

## 35.1 Service Responsibilities

In an e-commerce application, responsibilities can be separated as follows.

### Auth Service

- Register users.
- Hash passwords.
- Authenticate users.
- Generate access tokens.
- Validate authentication.

### Product Service

- Create products.
- List products.
- Retrieve a product.
- Update products.
- Delete products.

### Order Service

- Create orders.
- Store order items.
- Track order status.
- Request product information.
- Publish order events.

### Notification Service

- Receive events.
- Process messages asynchronously.
- Send notifications.

## 35.2 API Gateway

An API Gateway is an entry point through which clients access multiple backend services.

```text
             Client
                |
                v
           API Gateway
                |
        +-------+-------+
        |       |       |
        v       v       v
      Auth   Product   Order
    Service  Service  Service
```

**Responsibilities:**
- Routes requests to the correct service.
- Can handle authentication and authorization.
- Can apply rate limiting.
- Can centralize request handling.

An API Gateway is useful but is not mandatory in every microservices architecture.

## 35.3 Synchronous Communication

Synchronous communication means one service sends a request to another service and waits for its response.

Common examples:
- HTTP REST APIs.
- gRPC.

Example:

```text
Order Service
      |
      | HTTP Request
      v
Product Service
      |
      | Response
      v
Order Service
```

**Advantages:**
- Simple request-response model.
- Immediate response.
- Easy to understand.

**Disadvantages:**
- Services depend on each other's availability.
- Network latency affects response time.
- Failure in one service can affect another service.

## 35.4 Asynchronous Communication

Asynchronous communication allows a service to send a message or event without waiting for another service to finish processing it.

A message broker can store messages until a consumer processes them.

Example:

```text
Order Service
      |
      v
 Message Broker
      |
      v
Notification Service
```

**Advantages:**
- Services are more loosely coupled.
- Producer does not need to wait for consumer processing.
- Useful for background operations.
- Can improve resilience.

**Disadvantages:**
- More complex message handling.
- Messages may be delayed.
- Duplicate delivery must be handled.
- Monitoring and debugging can be harder.

## 35.5 API Communication vs Message Communication

| API Communication | Message Communication |
|---|---|
| Usually request-response | Usually event/message based |
| Sender waits for response in synchronous calls | Sender can continue without waiting |
| Commonly HTTP or gRPC | Commonly RabbitMQ or Kafka |
| Direct service dependency | Looser coupling |
| Useful for immediate data retrieval | Useful for background tasks and events |

---

# Chapter 36 — First Microservice

## 36.1 What is a Microservice?

A microservice is an independently runnable application responsible for a specific business functionality.

Example: A Student Service manages student information.

## 36.2 Student Service Responsibilities

- Run on its own port.
- Connect to PostgreSQL.
- Fetch student records.
- Add new students.
- Work independently from other services.

## 36.3 Basic Structure

```text
student-service/
    |
    +-- config/
    |      |
    |      +-- db.js
    |
    +-- controllers/
    |      |
    |      +-- studentController.js
    |
    +-- routes/
    |      |
    |      +-- studentRoutes.js
    |
    +-- server.js
    +-- .env
    +-- package.json
```

## 36.4 Important Components

**Database Configuration:** Establishes and manages the PostgreSQL connection.

**Controller:** Contains business logic and database operations.

**Routes:** Define API endpoints and connect them to controller functions.

**Server:** Starts the Express application and registers middleware and routes.

**Environment Variables:** Store port and database configuration.

## 36.5 How a Request Works

```text
Client / Postman
       |
       v
Express Server
       |
       v
Student Route
       |
       v
Student Controller
       |
       v
PostgreSQL
       |
       v
JSON Response
```

## 36.6 Why is this a Microservice?

The Student Service:

- Has its own application.
- Has its own responsibilities.
- Runs independently.
- Has its own database connection.
- Exposes APIs to other applications.

It can work independently from other services.

---

# Chapter 37 — RabbitMQ and Asynchronous Communication

## 37.1 What is RabbitMQ?

RabbitMQ is an open-source message broker used to send, receive and route messages between applications or microservices.

It helps services communicate asynchronously without requiring direct communication at the same time.

## 37.2 Why Use RabbitMQ?

In microservices, one service may need to notify another service about an event.

Example:

When a user is created, the User Service may need to notify the Notification Service.

Instead of directly calling the Notification Service and waiting for it, the User Service can publish a message to RabbitMQ.

## 37.3 Basic RabbitMQ Architecture

```text
       Producer
           |
           v
        RabbitMQ
           |
           v
        Consumer
```

**Producer:** Application or service that sends messages.

**Message Broker:** Receives, stores and routes messages.

**Consumer:** Application or service that receives and processes messages.

## 37.4 RabbitMQ in Microservices

Example: User Registration.

```text
Client
   |
   v
User Service
   |
   +---- Save User in Database
   |
   +---- Publish USER_CREATED
                 |
                 v
              RabbitMQ
                 |
                 v
        Notification Service
                 |
                 v
        Send Notification
```

The User Service does not need to wait for the notification to finish.

## 37.5 Producer

A producer is the service that publishes messages to RabbitMQ.

Example: User Service publishes a `USER_CREATED` event after successfully creating a user.

## 37.6 Consumer

A consumer is the service that receives messages from RabbitMQ and processes them.

Example: Notification Service consumes `USER_CREATED` and sends a welcome notification.

## 37.7 Queue

A queue is a buffer that stores messages until consumers receive and process them.

Example:

```text
Queue: user_created

Message 1
Message 2
Message 3
```

## 37.8 Exchange

An exchange receives messages from producers and routes them to queues according to its routing rules.

Common exchange types:

| Exchange Type | Purpose |
|---|---|
| Direct | Routes using an exact routing key |
| Fanout | Sends messages to all bound queues |
| Topic | Routes using routing-key patterns |
| Headers | Routes using message headers |

## 37.9 Binding

A binding is a relationship between an exchange and a queue.

It tells RabbitMQ how messages should be routed to a queue.

## 37.10 Routing Key

A routing key is a string used by an exchange to decide which queue should receive a message.

Example:

```text
user.created
order.placed
payment.completed
```

## 37.11 Message Acknowledgement (ACK)

An acknowledgement tells RabbitMQ that a consumer has successfully processed a message.

After acknowledgement, RabbitMQ can remove the message from the queue.

## 37.12 Message Rejection / NACK

A consumer can reject or negatively acknowledge a message when it cannot process it.

Depending on configuration, the message may be requeued or discarded.

## 37.13 RabbitMQ vs Direct HTTP Communication

| RabbitMQ | Direct HTTP |
|---|---|
| Message-based communication | Request-response communication |
| Usually asynchronous | Often synchronous |
| Uses queues and exchanges | Uses API endpoints |
| Producer can continue without waiting for processing | Caller often waits for response |
| Useful for background events | Useful for immediate responses |

## 37.14 Advantages of RabbitMQ

- Loose coupling between services.
- Asynchronous communication.
- Message buffering.
- Supports message acknowledgements.
- Helps process background tasks.
- Can improve resilience when consumers are temporarily unavailable.

## 37.15 Challenges of RabbitMQ

- Requires broker setup and monitoring.
- Messages may be delivered more than once.
- Consumers should handle duplicate messages safely.
- Message ordering and retries need careful design.
- Failed messages need suitable handling.

## 37.16 Complete RabbitMQ Flow

```text
1. Client sends a request
          |
          v
2. User Service creates a user
          |
          v
3. User Service saves user data
          |
          v
4. Producer publishes USER_CREATED
          |
          v
5. RabbitMQ receives the message
          |
          v
6. Message enters the queue
          |
          v
7. Notification Service consumes it
          |
          v
8. Notification Service processes it
          |
          v
9. Consumer acknowledges the message
```

## 37.17 Important RabbitMQ Terms

| Term | Definition |
|---|---|
| Producer | Sends messages |
| Consumer | Receives and processes messages |
| Broker | Manages message routing and delivery |
| Queue | Stores messages |
| Exchange | Routes messages to queues |
| Binding | Connects exchange and queue |
| Routing Key | Helps decide message destination |
| ACK | Confirms successful processing |
| NACK | Indicates unsuccessful processing |

---

# FINAL QUICK REVISION

## 1. DBMS Fundamentals

| Topic | Remember |
|---|---|
| DBMS | Software used to manage databases |
| Entity | Real-world object |
| Attribute | Property of an entity |
| Relationship | Association between entities |
| Tuple | Row |
| Attribute | Column |
| Degree | Number of columns |
| Cardinality | Number of rows |
| Primary Key | Uniquely identifies a row |
| Foreign Key | References a key in another table |

## 2. SQL

| Topic | Remember |
|---|---|
| DDL | Defines database structure |
| DML | Modifies data |
| DQL | Retrieves data |
| DCL | Controls permissions |
| TCL | Controls transactions |
| WHERE | Filters rows |
| HAVING | Filters groups |
| JOIN | Combines related columns/rows |
| UNION | Combines results and removes duplicates |
| UNION ALL | Keeps duplicates |
| Subquery | Query inside another query |
| View | Virtual table based on a query |

## 3. Database Design and Transactions

| Topic | Remember |
|---|---|
| Normalization | Reduces redundancy |
| 1NF | Atomic values |
| 2NF | No partial dependency of non-prime attributes |
| 3NF | Removes improper transitive dependencies |
| BCNF | Every determinant is a superkey |
| ACID | Reliable transactions |
| Atomicity | All or nothing |
| Consistency | Valid state |
| Isolation | Independent execution |
| Durability | Permanent committed changes |
| UNDO | Restore old value |
| REDO | Reapply new value |
| WAL | Write log before database modification |

## 4. Performance and Concurrency

| Topic | Remember |
|---|---|
| Indexing | Faster data retrieval |
| Dense Index | Entry for every search-key value |
| Sparse Index | Entry for selected search-key values |
| Query Processing | Converts and executes SQL |
| Query Optimization | Chooses an efficient execution plan |
| Lost Update | One update overwrites another |
| Dirty Read | Reads uncommitted data |
| Non-Repeatable Read | Same row gives different values |
| Phantom Read | Repeated query returns different rows |
| Shared Lock | Read |
| Exclusive Lock | Write |
| 2PL | Growing and shrinking phases |
| Clustering | Multiple nodes work together |
| Replication | Copies of data |
| Partitioning | Divides a table |
| Sharding | Distributes data across servers |
| CQRS | Separates read and write responsibilities |

## 5. PostgreSQL

| Topic | Remember |
|---|---|
| PostgreSQL | Open-source ORDBMS |
| pgAdmin | GUI tool |
| psql | Command-line tool |
| Port | 5432 by default |
| SERIAL | Older auto-increment approach |
| IDENTITY | Modern identity column |
| UUID | 128-bit identifier |
| JSONB | Binary JSON representation |
| RETURNING | Returns affected rows |
| ILIKE | Case-insensitive pattern matching |
| MVCC | Maintains multiple row versions |
| VACUUM | Cleans up dead row versions |
| CTE | Temporary named query result |
| Procedure | Executes stored operations using CALL |
| Function | Returns a result and is commonly used with SELECT |
| Window Function | Calculates across rows without combining them |

## 6. Microservices

| Topic | Remember |
|---|---|
| Monolithic | One application deployed as a unit |
| Microservices | Multiple independent services |
| API Gateway | Entry point for routing requests |
| Database per Service | Each service owns its data |
| Synchronous | Request and wait for response |
| Asynchronous | Send message without waiting for processing |
| RabbitMQ | Message broker |
| Producer | Sends message |
| Consumer | Processes message |
| Queue | Stores messages |
| Exchange | Routes messages |
| ACK | Confirms processing |

---

# Important Diagrams to Practice for the Exam

1. 1-Tier, 2-Tier and 3-Tier Architecture.
2. ER Diagram with entities, attributes and relationships.
3. Cardinality: 1:1, 1:N and M:N.
4. ER-to-Table Mapping.
5. SQL Command Categories.
6. Different Types of SQL Joins.
7. Normalization: 1NF, 2NF, 3NF and BCNF.
8. ACID Properties.
9. Transaction States.
10. Shadow Copy Scheme.
11. Log-Based Recovery.
12. Query Processing Steps.
13. Shared Lock and Exclusive Lock.
14. Two-Phase Locking.
15. Primary and Secondary Indexing.
16. Dense and Sparse Indexing.
17. Clustering and Replication.
18. Horizontal and Vertical Partitioning.
19. Sharding Architecture.
20. CQRS Architecture.
21. Monolithic vs Microservices.
22. API Gateway Architecture.
23. RabbitMQ Producer-Queue-Consumer Flow.

---

**End of DBMS Complete Theory Revision Notes**

*Revision tip: Learn the definitions first, then understand the working and diagrams, and finally revise the comparison tables. For long-answer questions, write the definition, explanation, diagram/example, and advantages or disadvantages wherever relevant.*