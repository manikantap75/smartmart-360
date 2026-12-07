FROM liquibase/liquibase:4.29
ADD https://repo1.maven.org/maven2/com/oracle/database/jdbc/ojdbc11/23.5.0.24.07/ojdbc11-23.5.0.24.07.jar /liquibase/lib/ojdbc11.jar
COPY changelog /liquibase/changelog
COPY migrations /liquibase/migrations
