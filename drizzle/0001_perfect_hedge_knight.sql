CREATE TABLE `roadmap_submissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`company` varchar(255) NOT NULL,
	`year1Goals` json NOT NULL,
	`year3Goals` json NOT NULL,
	`year5Goals` json NOT NULL,
	`year10Goals` json NOT NULL,
	`bhagGoals` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `roadmap_submissions_id` PRIMARY KEY(`id`)
);
