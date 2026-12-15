SELECT M.name as Employee
from Employee E
INNER JOIN
Employee M
ON E.id = M.managerId
WHERE E.salary < M.salary;
