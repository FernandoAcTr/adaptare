-- AlterTable
ALTER TABLE `refresh_tokens` MODIFY `token` VARCHAR(512) NOT NULL;

-- AlterTable
ALTER TABLE `reset_password_tokens` MODIFY `token` VARCHAR(512) NOT NULL;
