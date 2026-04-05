-- CreateTable
CREATE TABLE `user` (
    `id_user` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_pegawai` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `nip` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `eselon` VARCHAR(191) NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `golongan` VARCHAR(191) NULL,

    UNIQUE INDEX `user_nip_key`(`nip`),
    PRIMARY KEY (`id_user`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usulan` (
    `id_usulan` INTEGER NOT NULL AUTO_INCREMENT,
    `id_user` INTEGER NOT NULL,
    `esl` VARCHAR(191) NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `jenisPegawai` VARCHAR(191) NOT NULL,
    `pangkatGol` VARCHAR(191) NOT NULL,
    `jabatanUsulan` VARCHAR(191) NOT NULL,
    `nrpNip` VARCHAR(191) NULL,
    `keterangan` VARCHAR(191) NULL,
    `dokumen` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'DIAJUKAN',

    INDEX `usulan_id_user_idx`(`id_user`),
    PRIMARY KEY (`id_usulan`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `rapat` (
    `id_rapat` INTEGER NOT NULL AUTO_INCREMENT,
    `id_user` INTEGER NOT NULL,
    `id_usulan` INTEGER NOT NULL,
    `kondisi` VARCHAR(191) NOT NULL,
    `catatan` VARCHAR(191) NULL,
    `keterangan` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL,

    INDEX `rapat_id_user_idx`(`id_user`),
    INDEX `rapat_id_usulan_idx`(`id_usulan`),
    PRIMARY KEY (`id_rapat`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usulan` ADD CONSTRAINT `usulan_id_user_fkey` FOREIGN KEY (`id_user`) REFERENCES `user`(`id_user`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `rapat` ADD CONSTRAINT `rapat_id_user_fkey` FOREIGN KEY (`id_user`) REFERENCES `user`(`id_user`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `rapat` ADD CONSTRAINT `rapat_id_usulan_fkey` FOREIGN KEY (`id_usulan`) REFERENCES `usulan`(`id_usulan`) ON DELETE CASCADE ON UPDATE CASCADE;
