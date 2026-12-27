INSERT INTO tasks (title, description, status, priority)
SELECT
    'Prepare project documentation',
    'Document the enterprise application architecture.',
    'pending',
    'high'
WHERE NOT EXISTS (
    SELECT 1 FROM tasks
    WHERE title = 'Prepare project documentation'
);

INSERT INTO tasks (title, description, status, priority)
SELECT
    'Configure development environment',
    'Prepare the development environment for the application.',
    'in_progress',
    'medium'
WHERE NOT EXISTS (
    SELECT 1 FROM tasks
    WHERE title = 'Configure development environment'
);

INSERT INTO tasks (title, description, status, priority)
SELECT
    'Review application health',
    'Verify application health and API availability.',
    'completed',
    'low'
WHERE NOT EXISTS (
    SELECT 1 FROM tasks
    WHERE title = 'Review application health'
);