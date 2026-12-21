-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 20, 2026 at 08:01 AM
-- Server version: 11.4.14-MariaDB-cll-lve
-- PHP Version: 8.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sxqtfofyja_xxx-kenyadesires-xyz`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `thumbnail` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `thumbnail`, `created_at`, `updated_at`) VALUES
('1D4MLKt10K53oWGI27uQ', 'Big Dick', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fbig_dick_1776610727027_5f1f6e22.png?alt=media&token=4b294129-71c1-4cc6-b459-d532f08fdae9', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('1lVqwV1l1pp5eLAyULAU', '60 Fps', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2F60_fps_1776620172681_89ff60a4.png?alt=media&token=9ece9b4b-cf3f-435d-b3e1-c0ebde207daf', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('2sTbXrUWFjhOW6tu59pK', 'Students', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fstudents_1776620804001_54453028.png?alt=media&token=aa56c141-16a3-49da-80ce-bf2a8f1b757c', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('3UmNAnaXJIcM8Tb3sOls', 'Interracial', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Finterracial_1776620877614_6bed59ba.png?alt=media&token=c7037097-0180-4204-bb2a-5c1a9b1898eb', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('7h4zRRHD8MAVd2IXCSIb', 'Outdoor', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Foutdoor_1776618207146_9a149b22.png?alt=media&token=b5b91117-4bdb-47e0-a230-75837f6d1393', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('b1bdCuGMYAlzu5ElXcdP', 'African', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fafrican_1776611047057_4419ecf0.png?alt=media&token=f80b1c6f-2a66-4992-8a28-1657489e9dfb', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('DAXjnoHm8OKM88YbFRSX', 'Small Tits', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fsmall_tits_1776621940454_77cd6d88.png?alt=media&token=5d336aa6-a0c2-4477-aaf2-fdeffab481be', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('ezlW01GgV1TfRn2jyUZm', 'Bdsm', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fbdsm_1776619568417_8b1ca7e9.png?alt=media&token=77d87bcb-c758-4c58-8e99-3e60ba3ec325', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('FBruI4zvJd4GWmkYabVr', 'Public', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fpublic_1776622313847_c717742e.png?alt=media&token=10ee67b0-0775-4be2-985d-a7f5eac87fbb', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('fr0HVOxVa1X9FynUTiix', 'Bbw', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fbbw_1776619406963_cd9cfcbe.png?alt=media&token=5b2453f9-83c3-42aa-a99c-f5c9b498107b', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('GfADZn6FjyCX6eoKQ0Wt', 'Hotel', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fhotel_1776621440641_920b8330.png?alt=media&token=71c0ed6d-668d-4839-974b-e1cb5553181d', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('gGBNGMJybiEJzQfaYoGv', 'Homemade', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fhomemade_1776622052553_02e5ea05.png?alt=media&token=31dc490f-5919-4348-8aab-d1ca0e3588b4', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('gU1YA8pkzpU0yMdqCAOE', 'Anal', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fanal_1776623506855_6ee453f4.png?alt=media&token=ba3d6b7e-5f0d-457c-8baa-7d879812169a', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('hGD5t3sQqpotnjcFCZdD', 'For Women', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Ffor_women_1776621197477_c3c99b55.png?alt=media&token=bcf57294-bc5a-4851-9c62-a38cf5c317e2', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('HGRs8Jr6KThVx2vDayO5', 'Big Ass', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fbig_ass_1776610608228_86fdb843.png?alt=media&token=502cf573-b956-4ffa-9308-cb93d48a3b24', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('IAkoYX9rKJ9gTP1oZJqp', 'Massage', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fmassage_1776621041518_0dde29f6.png?alt=media&token=e753f471-6300-4033-bfed-f8687ecdd103', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('JsEnJ4cJigrFrXBAUbB1', 'Fat', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Ffat_1776621293201_4e8b382e.png?alt=media&token=7996cfab-2314-45a1-8a92-af2354caecde', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('lMHOGV1SGNsbxfJslTid', 'Orgy', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Forgy_1776621114514_4cbb7e51.png?alt=media&token=2c1ed5fb-350c-42a4-831f-d2a1843c4565', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('MklIJhwim33owzU9wxLb', 'Hd Sex', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fhd_sex_1776622454919_77f18476.png?alt=media&token=9da4d866-8a38-46c2-a9a2-77cfe2830324', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('MwHGPAZk57CU8P7hiedB', 'Handjob', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fhandjob_1776610870751_2a595e41.png?alt=media&token=07067316-98ef-4f40-b0ed-bad1c685d4c4', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('N3sw0qzHOJbLknsP2v6X', 'Mature', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fmature_1776620437464_0c2a0a1c.png?alt=media&token=1985d0f5-d8fa-427d-a66b-7b9a9bbd730e', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('nOPYTfB0G1IHKH3Js03C', 'Big Tits', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fbig_tits_1776620042214_c6bfef81.png?alt=media&token=b33ab0cc-b752-4052-8f31-409dbfc90d2f', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('o9u0hfiQMen0WdzTMhS3', 'Milf', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fmilf_1776622182786_1838bc35.png?alt=media&token=3c2e602a-6c63-43a4-916c-3c583e1438a9', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('p5agC84zcI7IKWPCF2sP', 'Ebony', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Febony_1776619457585_899ada27.png?alt=media&token=c35e8175-dc86-4b15-b8db-8bef81cc9ae4', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('QC297x6IOd2L9vvAEHxZ', 'Petite', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fpetite_1776620714258_0072191f.png?alt=media&token=a339c8a5-c148-4621-8edd-a561c4c5ce8d', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('SNcSNKP1hvQLzi8Js5kI', 'Threesome', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fthreesome_1776621583068_a2f194fd.png?alt=media&token=62e81f8f-4b99-4806-8196-7932f36bfab9', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('wo3cVuG7s3GQbwZFe9yz', 'Kenyan', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fkenyan_1776619740550_dc025d7d.png?alt=media&token=a37b6646-06a1-470d-8ea7-362f573a8594', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('X5rw54FHUiKode3klz0d', 'Webcam', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fwebcam_1776618689851_65f3d726.png?alt=media&token=e4e24191-4295-40ae-82b9-fc98d4aae093', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('YS3Ndq2rMkh2Gtw9EJvy', 'Teen', 'https://firebasestorage.googleapis.com/v0/b/naiporn-1180a.firebasestorage.app/o/categories%2Fteen_1776619660815_4fbe039a.png?alt=media&token=649b496c-0c8f-4e00-ba9e-ac8d619858b4', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `video_id` varchar(255) NOT NULL,
  `text` text NOT NULL,
  `likes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`likes`)),
  `dislikes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`dislikes`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `user_id`, `video_id`, `text`, `likes`, `dislikes`, `created_at`, `updated_at`) VALUES
('eXF9XOfkozyy9aXbeRap', 'user_3ExCtfSr7WJj4b4aeHDShDF7Nkv', 'CBlB5qiAeZy', 'wow i like this girl she is so beautiful', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('gHcPoUPcELDs4Qb1SF51', 'user_3ExCtfSr7WJj4b4aeHDShDF7Nkv', 'GXW9NyFFR20', 'hi like you all!!!', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('KG6i0Xii966xtu74wUTo', 'user_3ExCtfSr7WJj4b4aeHDShDF7Nkv', 'h8XyAKOl1aV', 'sweety send me your number', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('qSPZKcE1iM2CI5FfcLKi', 'user_3ExCtfSr7WJj4b4aeHDShDF7Nkv', 'Z0GohOf8mU9', 'nice  \n\n', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `playlists`
--

CREATE TABLE `playlists` (
  `id` varchar(255) NOT NULL,
  `title` text NOT NULL,
  `description` text DEFAULT NULL,
  `user_id` varchar(255) NOT NULL,
  `videos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`videos`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `search_terms`
--

CREATE TABLE `search_terms` (
  `id` varchar(255) NOT NULL,
  `term` text NOT NULL,
  `normalized_term` text NOT NULL,
  `count` bigint(20) NOT NULL DEFAULT 0,
  `last_searched_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `search_terms`
--

INSERT INTO `search_terms` (`id`, `term`, `normalized_term`, `count`, `last_searched_at`) VALUES
('..%2f..%2f..%2f..%2fetc%2fpasswd', '..%2f..%2f..%2f..%2fetc%2fpasswd', '..%2f..%2f..%2f..%2fetc%2fpasswd', 58, '0000-00-00 00:00:00'),
('??', '??', '??', 1, '0000-00-00 00:00:00'),
('abela danger', 'abela danger', 'abela danger', 1, '0000-00-00 00:00:00'),
('africa', 'Africa', 'africa', 3, '0000-00-00 00:00:00'),
('africa anol', 'Africa anol', 'africa anol', 1, '0000-00-00 00:00:00'),
('african', 'African', 'african', 10, '0000-00-00 00:00:00'),
('african gay', 'African gay', 'african gay', 1, '0000-00-00 00:00:00'),
('african porn videos', 'African porn videos', 'african porn videos', 1, '0000-00-00 00:00:00'),
('african sex trip', 'African sex trip', 'african sex trip', 1, '0000-00-00 00:00:00'),
('african teens', 'African teens', 'african teens', 1, '0000-00-00 00:00:00'),
('aletta', 'aletta', 'aletta', 57, '0000-00-00 00:00:00'),
('alicia', 'alicia', 'alicia', 77, '0000-00-00 00:00:00'),
('alicia kanini', 'Alicia Kanini', 'alicia kanini', 97, '0000-00-00 00:00:00'),
('alicia kaninini', 'Alicia kaninini', 'alicia kaninini', 1, '0000-00-00 00:00:00'),
('anal', 'Anal', 'anal', 87, '0000-00-00 00:00:00'),
('arab', 'arab', 'arab', 1, '0000-00-00 00:00:00'),
('asdf1234xyz', 'asdf1234xyz', 'asdf1234xyz', 1, '0000-00-00 00:00:00'),
('asia', 'Asia', 'asia', 1, '0000-00-00 00:00:00'),
('asia teen tranny', 'Asia teen tranny', 'asia teen tranny', 1, '0000-00-00 00:00:00'),
('asia tranny', 'Asia tranny', 'asia tranny', 1, '0000-00-00 00:00:00'),
('asian', 'Asian', 'asian', 5, '0000-00-00 00:00:00'),
('ass', 'ass', 'ass', 7, '0000-00-00 00:00:00'),
('baba na mwan wakitomban kenya', 'Baba na mwan wakitomban kenya', 'baba na mwan wakitomban kenya', 1, '0000-00-00 00:00:00'),
('babetube', 'babetube', 'babetube', 1, '0000-00-00 00:00:00'),
('backshots', 'backshots', 'backshots', 3, '0000-00-00 00:00:00'),
('baikoko', 'Baikoko', 'baikoko', 10, '0000-00-00 00:00:00'),
('baikoko dance uchi', 'Baikoko dance uchi', 'baikoko dance uchi', 1, '0000-00-00 00:00:00'),
('baikoko dance uswazi', 'Baikoko dance uswazi', 'baikoko dance uswazi', 2, '0000-00-00 00:00:00'),
('baikoko dance xxx video', 'Baikoko dance XXX video', 'baikoko dance xxx video', 1, '0000-00-00 00:00:00'),
('baltasal', 'Baltasal', 'baltasal', 2, '0000-00-00 00:00:00'),
('baltasar', 'Baltasar', 'baltasar', 5, '0000-00-00 00:00:00'),
('baltasar ebang scêne 88', 'Baltasar Ebang Scêne 88', 'baltasar ebang scêne 88', 2, '0000-00-00 00:00:00'),
('baltazar 15', 'Baltazar 15', 'baltazar 15', 2, '0000-00-00 00:00:00'),
('balthazar', 'Balthazar', 'balthazar', 5, '0000-00-00 00:00:00'),
('balthazar all vedios', 'Balthazar all vedios', 'balthazar all vedios', 2, '0000-00-00 00:00:00'),
('balthazar xxx', 'Balthazar xxx', 'balthazar xxx', 4, '0000-00-00 00:00:00'),
('bang bus', 'Bang bus', 'bang bus', 1, '0000-00-00 00:00:00'),
('bbc', 'bbc', 'bbc', 1, '0000-00-00 00:00:00'),
('bbw', 'Bbw', 'bbw', 5, '0000-00-00 00:00:00'),
('bbw xxx', 'BBW xxx', 'bbw xxx', 1, '0000-00-00 00:00:00'),
('best sex', 'Best sex', 'best sex', 1, '0000-00-00 00:00:00'),
('big', 'Big', 'big', 7, '0000-00-00 00:00:00'),
('big ass', 'Big ass', 'big ass', 2, '0000-00-00 00:00:00'),
('big booty', 'Big booty', 'big booty', 1, '0000-00-00 00:00:00'),
('big but', 'Big but', 'big but', 1, '0000-00-00 00:00:00'),
('big dick', 'Big dick', 'big dick', 1, '0000-00-00 00:00:00'),
('bigdick', 'Bigdick', 'bigdick', 1, '0000-00-00 00:00:00'),
('black', 'Black', 'black', 2, '0000-00-00 00:00:00'),
('black africans xxx video', 'black Africans xxx video', 'black africans xxx video', 1, '0000-00-00 00:00:00'),
('bondage', 'Bondage', 'bondage', 1, '0000-00-00 00:00:00'),
('bongo', 'Bongo', 'bongo', 3, '0000-00-00 00:00:00'),
('boobs', 'boobs', 'boobs', 2, '0000-00-00 00:00:00'),
('boy fuck neighbours wife', 'Boy fuck Neighbours wife', 'boy fuck neighbours wife', 1, '0000-00-00 00:00:00'),
('boy fuckneighbours wife', 'Boy fuckNeighbours wife', 'boy fuckneighbours wife', 1, '0000-00-00 00:00:00'),
('brain', 'Brain', 'brain', 1, '0000-00-00 00:00:00'),
('brain njagi', 'Brain njagi', 'brain njagi', 1, '0000-00-00 00:00:00'),
('brazilian kenya combo', 'Brazilian Kenya combo', 'brazilian kenya combo', 1, '0000-00-00 00:00:00'),
('brian', 'Brian', 'brian', 7, '0000-00-00 00:00:00'),
('brian njagi', 'Brian njagi', 'brian njagi', 1, '0000-00-00 00:00:00'),
('brother', 'brother', 'brother', 1, '0000-00-00 00:00:00'),
('bug booty', 'Bug booty', 'bug booty', 1, '0000-00-00 00:00:00'),
('buns', 'Buns', 'buns', 1, '0000-00-00 00:00:00'),
('by force', 'By force', 'by force', 1, '0000-00-00 00:00:00'),
('cameraman', 'cameraman', 'cameraman', 3, '0000-00-00 00:00:00'),
('casting', 'casting', 'casting', 1, '0000-00-00 00:00:00'),
('caught', 'Caught', 'caught', 1, '0000-00-00 00:00:00'),
('chicksue', 'Chicksue', 'chicksue', 1, '0000-00-00 00:00:00'),
('chidinma', 'Chidinma', 'chidinma', 1, '0000-00-00 00:00:00'),
('children pon', 'children pon', 'children pon', 1, '0000-00-00 00:00:00'),
('chinese', 'Chinese', 'chinese', 2, '0000-00-00 00:00:00'),
('chuo', 'Chuo', 'chuo', 1, '0000-00-00 00:00:00'),
('close', 'close', 'close', 1, '0000-00-00 00:00:00'),
('college girls', 'College girls', 'college girls', 1, '0000-00-00 00:00:00'),
('condom', 'condom', 'condom', 1, '0000-00-00 00:00:00'),
('couple', 'couple', 'couple', 1, '0000-00-00 00:00:00'),
('cowgirl', 'cowgirl', 'cowgirl', 2, '0000-00-00 00:00:00'),
('creampied', 'creampied', 'creampied', 1, '0000-00-00 00:00:00'),
('cum', 'CUM', 'cum', 4, '0000-00-00 00:00:00'),
('cum in mouth', 'cum in mouth', 'cum in mouth', 1, '0000-00-00 00:00:00'),
('cum inside', 'Cum inside', 'cum inside', 1, '0000-00-00 00:00:00'),
('cum swallow', 'CUM SWALLOW', 'cum swallow', 1, '0000-00-00 00:00:00'),
('cumshot', 'Cumshot', 'cumshot', 1, '0000-00-00 00:00:00'),
('cytherea', 'Cytherea', 'cytherea', 1, '0000-00-00 00:00:00'),
('dad', 'dad', 'dad', 64, '0000-00-00 00:00:00'),
('dan loads', 'Dan loads', 'dan loads', 3, '0000-00-00 00:00:00'),
('dark', 'Dark', 'dark', 1, '0000-00-00 00:00:00'),
('dark skin', 'Dark skin', 'dark skin', 1, '0000-00-00 00:00:00'),
('darkskin', 'Darkskin', 'darkskin', 1, '0000-00-00 00:00:00'),
('de balthazar', 'De Balthazar', 'de balthazar', 1, '0000-00-00 00:00:00'),
('dick', 'Dick', 'dick', 1, '0000-00-00 00:00:00'),
('dicksucking', 'dicksucking', 'dicksucking', 2, '0000-00-00 00:00:00'),
('doggystyle', 'doggystyle', 'doggystyle', 4, '0000-00-00 00:00:00'),
('east african', 'East African', 'east african', 1, '0000-00-00 00:00:00'),
('ebony', 'Ebony', 'ebony', 3, '0000-00-00 00:00:00'),
('egonga', 'Egonga', 'egonga', 3, '0000-00-00 00:00:00'),
('egonga vedio', 'Egonga vedio', 'egonga vedio', 1, '0000-00-00 00:00:00'),
('enema', 'enema', 'enema', 2, '0000-00-00 00:00:00'),
('engonga', 'engonga', 'engonga', 94, '0000-00-00 00:00:00'),
('eritrea', 'Eritrea', 'eritrea', 1, '0000-00-00 00:00:00'),
('ethiopia', 'ethiopia', 'ethiopia', 2, '0000-00-00 00:00:00'),
('facial', 'FACIAL', 'facial', 1, '0000-00-00 00:00:00'),
('fake', 'fake', 'fake', 1, '0000-00-00 00:00:00'),
('father', 'father', 'father', 1, '0000-00-00 00:00:00'),
('finger', 'finger', 'finger', 2, '0000-00-00 00:00:00'),
('fingering', 'Fingering', 'fingering', 1, '0000-00-00 00:00:00'),
('first time', 'First time', 'first time', 1, '0000-00-00 00:00:00'),
('fist', 'fist', 'fist', 2, '0000-00-00 00:00:00'),
('fisting', 'Fisting', 'fisting', 2, '0000-00-00 00:00:00'),
('fucked by white', 'Fucked By White', 'fucked by white', 1, '0000-00-00 00:00:00'),
('fucking the neighbors wife', 'Fucking The Neighbors Wife', 'fucking the neighbors wife', 1, '0000-00-00 00:00:00'),
('fucking the neighbours wife', 'Fucking the Neighbours wife', 'fucking the neighbours wife', 1, '0000-00-00 00:00:00'),
('gang', 'Gang', 'gang', 1, '0000-00-00 00:00:00'),
('gay', 'Gay', 'gay', 7, '0000-00-00 00:00:00'),
('granny', 'Granny', 'granny', 1, '0000-00-00 00:00:00'),
('grany black', 'Grany black', 'grany black', 1, '0000-00-00 00:00:00'),
('handjob', 'Handjob', 'handjob', 1, '0000-00-00 00:00:00'),
('hotel', 'Hotel', 'hotel', 1, '0000-00-00 00:00:00'),
('house', 'house', 'house', 1, '0000-00-00 00:00:00'),
('house maid', 'House maid', 'house maid', 1, '0000-00-00 00:00:00'),
('house party', 'House party', 'house party', 1, '0000-00-00 00:00:00'),
('huge booty', 'Huge Booty', 'huge booty', 2, '0000-00-00 00:00:00'),
('india', 'india', 'india', 1, '0000-00-00 00:00:00'),
('indian', 'Indian', 'indian', 3, '0000-00-00 00:00:00'),
('indo', 'Indo', 'indo', 1, '0000-00-00 00:00:00'),
('japan', 'japan', 'japan', 1, '0000-00-00 00:00:00'),
('jav', 'JAV', 'jav', 3, '0000-00-00 00:00:00'),
('kaleni xxx', 'Kaleni xxx', 'kaleni xxx', 1, '0000-00-00 00:00:00'),
('kampala', 'kampala', 'kampala', 1, '0000-00-00 00:00:00'),
('kano', 'Kano', 'kano', 2, '0000-00-00 00:00:00'),
('kathy deep', 'kathy deep', 'kathy deep', 4, '0000-00-00 00:00:00'),
('kayden', 'kayden', 'kayden', 1, '0000-00-00 00:00:00'),
('kayden kross', 'Kayden Kross', 'kayden kross', 1, '0000-00-00 00:00:00'),
('kaydenkross', 'kaydenkross', 'kaydenkross', 1, '0000-00-00 00:00:00'),
('kegema m', 'Kegema m', 'kegema m', 1, '0000-00-00 00:00:00'),
('kelly', 'kelly', 'kelly', 3, '0000-00-00 00:00:00'),
('kelly star', 'kelly star', 'kelly star', 1, '0000-00-00 00:00:00'),
('kendra lusy', 'kendra lusy', 'kendra lusy', 1, '0000-00-00 00:00:00'),
('kendralust', 'kendralust', 'kendralust', 1, '0000-00-00 00:00:00'),
('kenna', 'Kenna', 'kenna', 3, '0000-00-00 00:00:00'),
('kennakins', 'Kennakins', 'kennakins', 1, '0000-00-00 00:00:00'),
('keny', 'Keny', 'keny', 1, '0000-00-00 00:00:00'),
('kenya', 'Kenya', 'kenya', 22, '0000-00-00 00:00:00'),
('kenya and russia gy', 'KENYA AND RUSSIA GY', 'kenya and russia gy', 1, '0000-00-00 00:00:00'),
('kenya desires', 'Kenya desires', 'kenya desires', 1, '0000-00-00 00:00:00'),
('kenya gay', 'Kenya gay', 'kenya gay', 1, '0000-00-00 00:00:00'),
('kenya leak', 'kenya leak', 'kenya leak', 1, '0000-00-00 00:00:00'),
('kenya leaked', 'kenya leaked', 'kenya leaked', 1, '0000-00-00 00:00:00'),
('kenya sex', 'Kenya sex', 'kenya sex', 1, '0000-00-00 00:00:00'),
('kenya student', 'Kenya student', 'kenya student', 1, '0000-00-00 00:00:00'),
('kenya xxx', 'Kenya xxx', 'kenya xxx', 3, '0000-00-00 00:00:00'),
('kenyan', 'kenyan', 'kenyan', 147, '0000-00-00 00:00:00'),
('kenyan and extractvalue(5573,concat(0x7e,((select (elt(5573=5573,1)))),0x7e))-- -', 'kenyan AND EXTRACTVALUE(5573,CONCAT(0x7e,((SELECT (ELT(5573=5573,1)))),0x7e))-- -', 'kenyan and extractvalue(5573,concat(0x7e,((select (elt(5573=5573,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan and extractvalue(9018,concat(0x7e,((select (elt(9018=9018,1)))),0x7e))-- -', 'kenyan AND EXTRACTVALUE(9018,CONCAT(0x7e,((SELECT (ELT(9018=9018,1)))),0x7e))-- -', 'kenyan and extractvalue(9018,concat(0x7e,((select (elt(9018=9018,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan order by 1-- -', 'kenyan ORDER BY 1-- -', 'kenyan order by 1-- -', 1, '0000-00-00 00:00:00'),
('kenyan order by 1000-- -', 'kenyan ORDER BY 1000-- -', 'kenyan order by 1000-- -', 1, '0000-00-00 00:00:00'),
('kenyan outside', 'Kenyan outside', 'kenyan outside', 1, '0000-00-00 00:00:00'),
('kenyan real', 'Kenyan real', 'kenyan real', 1, '0000-00-00 00:00:00'),
('kenyan squirt', 'Kenyan squirt', 'kenyan squirt', 1, '0000-00-00 00:00:00'),
('kenyan threesome', 'Kenyan threesome', 'kenyan threesome', 1, '0000-00-00 00:00:00'),
('kenyan\" and extractvalue(1684,concat(0x7e,((select (elt(1684=1684,1)))),0x7e))-- -', 'kenyan\" AND EXTRACTVALUE(1684,CONCAT(0x7e,((SELECT (ELT(1684=1684,1)))),0x7e))-- -', 'kenyan\" and extractvalue(1684,concat(0x7e,((select (elt(1684=1684,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\" and extractvalue(4572,concat(0x7e,((select (elt(4572=4572,1)))),0x7e))-- -', 'kenyan\" AND EXTRACTVALUE(4572,CONCAT(0x7e,((SELECT (ELT(4572=4572,1)))),0x7e))-- -', 'kenyan\" and extractvalue(4572,concat(0x7e,((select (elt(4572=4572,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\") and extractvalue(4043,concat(0x7e,((select (elt(4043=4043,1)))),0x7e))-- -', 'kenyan\") AND EXTRACTVALUE(4043,CONCAT(0x7e,((SELECT (ELT(4043=4043,1)))),0x7e))-- -', 'kenyan\") and extractvalue(4043,concat(0x7e,((select (elt(4043=4043,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\") and extractvalue(9406,concat(0x7e,((select (elt(9406=9406,1)))),0x7e))-- -', 'kenyan\") AND EXTRACTVALUE(9406,CONCAT(0x7e,((SELECT (ELT(9406=9406,1)))),0x7e))-- -', 'kenyan\") and extractvalue(9406,concat(0x7e,((select (elt(9406=9406,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\")) and extractvalue(6646,concat(0x7e,((select (elt(6646=6646,1)))),0x7e))-- -', 'kenyan\")) AND EXTRACTVALUE(6646,CONCAT(0x7e,((SELECT (ELT(6646=6646,1)))),0x7e))-- -', 'kenyan\")) and extractvalue(6646,concat(0x7e,((select (elt(6646=6646,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\"))) and extractvalue(1692,concat(0x7e,((select (elt(1692=1692,1)))),0x7e))-- -', 'kenyan\"))) AND EXTRACTVALUE(1692,CONCAT(0x7e,((SELECT (ELT(1692=1692,1)))),0x7e))-- -', 'kenyan\"))) and extractvalue(1692,concat(0x7e,((select (elt(1692=1692,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\" and extractvalue(1885,concat(0x7e,((select (elt(1885=1885,1)))),0x7e))-- -', 'kenyan%\" AND EXTRACTVALUE(1885,CONCAT(0x7e,((SELECT (ELT(1885=1885,1)))),0x7e))-- -', 'kenyan%\" and extractvalue(1885,concat(0x7e,((select (elt(1885=1885,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\" and extractvalue(9301,concat(0x7e,((select (elt(9301=9301,1)))),0x7e))-- -', 'kenyan%\" AND EXTRACTVALUE(9301,CONCAT(0x7e,((SELECT (ELT(9301=9301,1)))),0x7e))-- -', 'kenyan%\" and extractvalue(9301,concat(0x7e,((select (elt(9301=9301,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\") and extractvalue(6969,concat(0x7e,((select (elt(6969=6969,1)))),0x7e))-- -', 'kenyan%\") AND EXTRACTVALUE(6969,CONCAT(0x7e,((SELECT (ELT(6969=6969,1)))),0x7e))-- -', 'kenyan%\") and extractvalue(6969,concat(0x7e,((select (elt(6969=6969,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\") and extractvalue(7024,concat(0x7e,((select (elt(7024=7024,1)))),0x7e))-- -', 'kenyan%\") AND EXTRACTVALUE(7024,CONCAT(0x7e,((SELECT (ELT(7024=7024,1)))),0x7e))-- -', 'kenyan%\") and extractvalue(7024,concat(0x7e,((select (elt(7024=7024,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\")) and extractvalue(2211,concat(0x7e,((select (elt(2211=2211,1)))),0x7e))-- -', 'kenyan%\")) AND EXTRACTVALUE(2211,CONCAT(0x7e,((SELECT (ELT(2211=2211,1)))),0x7e))-- -', 'kenyan%\")) and extractvalue(2211,concat(0x7e,((select (elt(2211=2211,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\"))) and extractvalue(7737,concat(0x7e,((select (elt(7737=7737,1)))),0x7e))-- -', 'kenyan%\"))) AND EXTRACTVALUE(7737,CONCAT(0x7e,((SELECT (ELT(7737=7737,1)))),0x7e))-- -', 'kenyan%\"))) and extractvalue(7737,concat(0x7e,((select (elt(7737=7737,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\' and extractvalue(3707,concat(0x7e,((select (elt(3707=3707,1)))),0x7e))-- -', 'kenyan%\' AND EXTRACTVALUE(3707,CONCAT(0x7e,((SELECT (ELT(3707=3707,1)))),0x7e))-- -', 'kenyan%\' and extractvalue(3707,concat(0x7e,((select (elt(3707=3707,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\' and extractvalue(7478,concat(0x7e,((select (elt(7478=7478,1)))),0x7e))-- -', 'kenyan%\' AND EXTRACTVALUE(7478,CONCAT(0x7e,((SELECT (ELT(7478=7478,1)))),0x7e))-- -', 'kenyan%\' and extractvalue(7478,concat(0x7e,((select (elt(7478=7478,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\') and extractvalue(1353,concat(0x7e,((select (elt(1353=1353,1)))),0x7e))-- -', 'kenyan%\') AND EXTRACTVALUE(1353,CONCAT(0x7e,((SELECT (ELT(1353=1353,1)))),0x7e))-- -', 'kenyan%\') and extractvalue(1353,concat(0x7e,((select (elt(1353=1353,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\') and extractvalue(3242,concat(0x7e,((select (elt(3242=3242,1)))),0x7e))-- -', 'kenyan%\') AND EXTRACTVALUE(3242,CONCAT(0x7e,((SELECT (ELT(3242=3242,1)))),0x7e))-- -', 'kenyan%\') and extractvalue(3242,concat(0x7e,((select (elt(3242=3242,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\')) and extractvalue(8683,concat(0x7e,((select (elt(8683=8683,1)))),0x7e))-- -', 'kenyan%\')) AND EXTRACTVALUE(8683,CONCAT(0x7e,((SELECT (ELT(8683=8683,1)))),0x7e))-- -', 'kenyan%\')) and extractvalue(8683,concat(0x7e,((select (elt(8683=8683,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan%\'))) and extractvalue(3394,concat(0x7e,((select (elt(3394=3394,1)))),0x7e))-- -', 'kenyan%\'))) AND EXTRACTVALUE(3394,CONCAT(0x7e,((SELECT (ELT(3394=3394,1)))),0x7e))-- -', 'kenyan%\'))) and extractvalue(3394,concat(0x7e,((select (elt(3394=3394,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\' and extractvalue(1870,concat(0x7e,((select (elt(1870=1870,1)))),0x7e))-- -', 'kenyan\' AND EXTRACTVALUE(1870,CONCAT(0x7e,((SELECT (ELT(1870=1870,1)))),0x7e))-- -', 'kenyan\' and extractvalue(1870,concat(0x7e,((select (elt(1870=1870,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\' and extractvalue(6702,concat(0x7e,((select (elt(6702=6702,1)))),0x7e))-- -', 'kenyan\' AND EXTRACTVALUE(6702,CONCAT(0x7e,((SELECT (ELT(6702=6702,1)))),0x7e))-- -', 'kenyan\' and extractvalue(6702,concat(0x7e,((select (elt(6702=6702,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\' order by 1-- -', 'kenyan\' ORDER BY 1-- -', 'kenyan\' order by 1-- -', 1, '0000-00-00 00:00:00'),
('kenyan\' order by 1000-- -', 'kenyan\' ORDER BY 1000-- -', 'kenyan\' order by 1000-- -', 1, '0000-00-00 00:00:00'),
('kenyan\') and extractvalue(3575,concat(0x7e,((select (elt(3575=3575,1)))),0x7e))-- -', 'kenyan\') AND EXTRACTVALUE(3575,CONCAT(0x7e,((SELECT (ELT(3575=3575,1)))),0x7e))-- -', 'kenyan\') and extractvalue(3575,concat(0x7e,((select (elt(3575=3575,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\') and extractvalue(9040,concat(0x7e,((select (elt(9040=9040,1)))),0x7e))-- -', 'kenyan\') AND EXTRACTVALUE(9040,CONCAT(0x7e,((SELECT (ELT(9040=9040,1)))),0x7e))-- -', 'kenyan\') and extractvalue(9040,concat(0x7e,((select (elt(9040=9040,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\')) and extractvalue(8756,concat(0x7e,((select (elt(8756=8756,1)))),0x7e))-- -', 'kenyan\')) AND EXTRACTVALUE(8756,CONCAT(0x7e,((SELECT (ELT(8756=8756,1)))),0x7e))-- -', 'kenyan\')) and extractvalue(8756,concat(0x7e,((select (elt(8756=8756,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan\'))) and extractvalue(1686,concat(0x7e,((select (elt(1686=1686,1)))),0x7e))-- -', 'kenyan\'))) AND EXTRACTVALUE(1686,CONCAT(0x7e,((SELECT (ELT(1686=1686,1)))),0x7e))-- -', 'kenyan\'))) and extractvalue(1686,concat(0x7e,((select (elt(1686=1686,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan) and extractvalue(2449,concat(0x7e,((select (elt(2449=2449,1)))),0x7e))-- -', 'kenyan) AND EXTRACTVALUE(2449,CONCAT(0x7e,((SELECT (ELT(2449=2449,1)))),0x7e))-- -', 'kenyan) and extractvalue(2449,concat(0x7e,((select (elt(2449=2449,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan) and extractvalue(9152,concat(0x7e,((select (elt(9152=9152,1)))),0x7e))-- -', 'kenyan) AND EXTRACTVALUE(9152,CONCAT(0x7e,((SELECT (ELT(9152=9152,1)))),0x7e))-- -', 'kenyan) and extractvalue(9152,concat(0x7e,((select (elt(9152=9152,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan)) and extractvalue(2321,concat(0x7e,((select (elt(2321=2321,1)))),0x7e))-- -', 'kenyan)) AND EXTRACTVALUE(2321,CONCAT(0x7e,((SELECT (ELT(2321=2321,1)))),0x7e))-- -', 'kenyan)) and extractvalue(2321,concat(0x7e,((select (elt(2321=2321,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan))) and extractvalue(7682,concat(0x7e,((select (elt(7682=7682,1)))),0x7e))-- -', 'kenyan))) AND EXTRACTVALUE(7682,CONCAT(0x7e,((SELECT (ELT(7682=7682,1)))),0x7e))-- -', 'kenyan))) and extractvalue(7682,concat(0x7e,((select (elt(7682=7682,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan)))) and extractvalue(3587,concat(0x7e,((select (elt(3587=3587,1)))),0x7e))-- -', 'kenyan)))) AND EXTRACTVALUE(3587,CONCAT(0x7e,((SELECT (ELT(3587=3587,1)))),0x7e))-- -', 'kenyan)))) and extractvalue(3587,concat(0x7e,((select (elt(3587=3587,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyans', 'Kenyans', 'kenyans', 1, '0000-00-00 00:00:00'),
('kenyans fuck', 'Kenyans fuck', 'kenyans fuck', 1, '0000-00-00 00:00:00'),
('kenyans porn', 'Kenyans porn', 'kenyans porn', 1, '0000-00-00 00:00:00'),
('kenyan` and extractvalue(2489,concat(0x7e,((select (elt(2489=2489,1)))),0x7e))-- -', 'kenyan` AND EXTRACTVALUE(2489,CONCAT(0x7e,((SELECT (ELT(2489=2489,1)))),0x7e))-- -', 'kenyan` and extractvalue(2489,concat(0x7e,((select (elt(2489=2489,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan` and extractvalue(5248,concat(0x7e,((select (elt(5248=5248,1)))),0x7e))-- -', 'kenyan` AND EXTRACTVALUE(5248,CONCAT(0x7e,((SELECT (ELT(5248=5248,1)))),0x7e))-- -', 'kenyan` and extractvalue(5248,concat(0x7e,((select (elt(5248=5248,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan`) and extractvalue(1412,concat(0x7e,((select (elt(1412=1412,1)))),0x7e))-- -', 'kenyan`) AND EXTRACTVALUE(1412,CONCAT(0x7e,((SELECT (ELT(1412=1412,1)))),0x7e))-- -', 'kenyan`) and extractvalue(1412,concat(0x7e,((select (elt(1412=1412,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan`) and extractvalue(4296,concat(0x7e,((select (elt(4296=4296,1)))),0x7e))-- -', 'kenyan`) AND EXTRACTVALUE(4296,CONCAT(0x7e,((SELECT (ELT(4296=4296,1)))),0x7e))-- -', 'kenyan`) and extractvalue(4296,concat(0x7e,((select (elt(4296=4296,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan`)) and extractvalue(6419,concat(0x7e,((select (elt(6419=6419,1)))),0x7e))-- -', 'kenyan`)) AND EXTRACTVALUE(6419,CONCAT(0x7e,((SELECT (ELT(6419=6419,1)))),0x7e))-- -', 'kenyan`)) and extractvalue(6419,concat(0x7e,((select (elt(6419=6419,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenyan`))) and extractvalue(7777,concat(0x7e,((select (elt(7777=7777,1)))),0x7e))-- -', 'kenyan`))) AND EXTRACTVALUE(7777,CONCAT(0x7e,((SELECT (ELT(7777=7777,1)))),0x7e))-- -', 'kenyan`))) and extractvalue(7777,concat(0x7e,((select (elt(7777=7777,1)))),0x7e))-- -', 1, '0000-00-00 00:00:00'),
('kenzie', 'kenzie', 'kenzie', 1, '0000-00-00 00:00:00'),
('kiannadior', 'kiannaDior', 'kiannadior', 1, '0000-00-00 00:00:00'),
('kifo cha mende', 'Kifo cha mende', 'kifo cha mende', 2, '0000-00-00 00:00:00'),
('kikuyu ladies', 'Kikuyu ladies', 'kikuyu ladies', 1, '0000-00-00 00:00:00'),
('king zephaniah', 'king zephaniah', 'king zephaniah', 1, '0000-00-00 00:00:00'),
('kingzroom', 'kingzroom', 'kingzroom', 3, '0000-00-00 00:00:00'),
('kira noir', 'kira noir', 'kira noir', 1, '0000-00-00 00:00:00'),
('kissa sins', 'kissa sins', 'kissa sins', 1, '0000-00-00 00:00:00'),
('kiswahili kenya', 'Kiswahili kenya', 'kiswahili kenya', 1, '0000-00-00 00:00:00'),
('kiswairi', 'Kiswairi', 'kiswairi', 1, '0000-00-00 00:00:00'),
('koxxx', 'koxxx', 'koxxx', 1, '0000-00-00 00:00:00'),
('kubambia adi kudnya', 'Kubambia adi kudnya', 'kubambia adi kudnya', 1, '0000-00-00 00:00:00'),
('kufirana', 'Kufirana', 'kufirana', 1, '0000-00-00 00:00:00'),
('kuma', 'Kuma', 'kuma', 1, '0000-00-00 00:00:00'),
('kuma tamu', 'Kuma tamu', 'kuma tamu', 2, '0000-00-00 00:00:00'),
('kunya', 'Kunya', 'kunya', 3, '0000-00-00 00:00:00'),
('kutombana', 'Kutombana', 'kutombana', 1, '0000-00-00 00:00:00'),
('kwa nguvu', 'Kwa nguvu', 'kwa nguvu', 1, '0000-00-00 00:00:00'),
('lady boy', 'Lady boy', 'lady boy', 1, '0000-00-00 00:00:00'),
('lady boy and', 'Lady boy And', 'lady boy and', 1, '0000-00-00 00:00:00'),
('lady boy girl', 'Lady boy girl', 'lady boy girl', 1, '0000-00-00 00:00:00'),
('leah gotti', 'Leah gotti', 'leah gotti', 1, '0000-00-00 00:00:00'),
('leaks', 'Leaks', 'leaks', 1, '0000-00-00 00:00:00'),
('lesbian', 'Lesbian', 'lesbian', 1, '0000-00-00 00:00:00'),
('licking', 'Licking', 'licking', 1, '0000-00-00 00:00:00'),
('liddos', 'Liddos', 'liddos', 2, '0000-00-00 00:00:00'),
('lizebin', 'Lizebin', 'lizebin', 1, '0000-00-00 00:00:00'),
('maa beta viral video', 'Maa beta viral video', 'maa beta viral video', 1, '0000-00-00 00:00:00'),
('maid', 'Maid', 'maid', 1, '0000-00-00 00:00:00'),
('married', 'Married', 'married', 1, '0000-00-00 00:00:00'),
('masturbation', 'masturbation?', 'masturbation?', 1, '0000-00-00 00:00:00'),
('mature', 'Mature', 'mature', 1, '0000-00-00 00:00:00'),
('maya', 'maya', 'maya', 2, '0000-00-00 00:00:00'),
('mbongo', 'Mbongo', 'mbongo', 5, '0000-00-00 00:00:00'),
('missionary', 'Missionary', 'missionary', 1, '0000-00-00 00:00:00'),
('mkorofi', 'Mkorofi', 'mkorofi', 2, '0000-00-00 00:00:00'),
('mkudu', 'Mkudu', 'mkudu', 1, '0000-00-00 00:00:00'),
('mkund', 'Mkund', 'mkund', 2, '0000-00-00 00:00:00'),
('mkundu', 'Mkundu', 'mkundu', 5, '0000-00-00 00:00:00'),
('moaning', 'Moaning', 'moaning', 1, '0000-00-00 00:00:00'),
('mom', 'mom', 'mom', 64, '0000-00-00 00:00:00'),
('mom son', 'Mom son', 'mom son', 1, '0000-00-00 00:00:00'),
('mombasa', 'Mombasa', 'mombasa', 4, '0000-00-00 00:00:00'),
('mompov', 'Mompov', 'mompov', 1, '0000-00-00 00:00:00'),
('mtanzania video', 'Mtanzania video', 'mtanzania video', 3, '0000-00-00 00:00:00'),
('muslim', 'Muslim', 'muslim', 1, '0000-00-00 00:00:00'),
('mwaga', 'Mwaga', 'mwaga', 1, '0000-00-00 00:00:00'),
('mwanafunzi', 'Mwanafunzi', 'mwanafunzi', 1, '0000-00-00 00:00:00'),
('naija', 'Naija', 'naija', 2, '0000-00-00 00:00:00'),
('nairobi', 'Nairobi', 'nairobi', 2, '0000-00-00 00:00:00'),
('nakojoa', 'Nakojoa', 'nakojoa', 1, '0000-00-00 00:00:00'),
('napal', 'napal', 'napal', 2, '0000-00-00 00:00:00'),
('neighbours wife', 'Neighbours wife', 'neighbours wife', 1, '0000-00-00 00:00:00'),
('nepal', 'Nepal', 'nepal', 4, '0000-00-00 00:00:00'),
('nepal sexye video big', 'Nepal sexye video big', 'nepal sexye video big', 1, '0000-00-00 00:00:00'),
('nigerian big ass', 'nigerian big ass', 'nigerian big ass', 51, '0000-00-00 00:00:00'),
('njagi', 'Njagi', 'njagi', 1, '0000-00-00 00:00:00'),
('nolly', 'Nolly', 'nolly', 1, '0000-00-00 00:00:00'),
('outdoor', 'outdoor', 'outdoor', 2, '0000-00-00 00:00:00'),
('party', 'Party', 'party', 1, '0000-00-00 00:00:00'),
('pee', 'pee', 'pee', 1, '0000-00-00 00:00:00'),
('petite', 'Petite', 'petite', 1, '0000-00-00 00:00:00'),
('pettite', 'Pettite', 'pettite', 1, '0000-00-00 00:00:00'),
('pgsa  paaylse  xnxx xxx  hd', 'Pgsa  paaylse  xnxx xxx  HD', 'pgsa  paaylse  xnxx xxx  hd', 1, '0000-00-00 00:00:00'),
('piss', 'piss', 'piss', 1, '0000-00-00 00:00:00'),
('play', 'play', 'play', 1, '0000-00-00 00:00:00'),
('playhouse episode', 'PlayHouse Episode', 'playhouse episode', 1, '0000-00-00 00:00:00'),
('playhouse episode 1', 'PlayHouse Episode 1', 'playhouse episode 1', 1, '0000-00-00 00:00:00'),
('playhouse episode 2', 'PlayHouse Episode 2', 'playhouse episode 2', 1, '0000-00-00 00:00:00'),
('playhouse episode 3', 'PlayHouse Episode 3', 'playhouse episode 3', 1, '0000-00-00 00:00:00'),
('pmv', 'pmv', 'pmv', 1, '0000-00-00 00:00:00'),
('pregnant', 'pregnant', 'pregnant', 1, '0000-00-00 00:00:00'),
('pudding pot', 'pudding pot', 'pudding pot', 1, '0000-00-00 00:00:00'),
('pussy slap', 'pussy slap', 'pussy slap', 61, '0000-00-00 00:00:00'),
('pussy spank', 'pussy spank', 'pussy spank', 59, '0000-00-00 00:00:00'),
('quickie', 'Quickie', 'quickie', 1, '0000-00-00 00:00:00'),
('reagen foxx', 'Reagen foxx', 'reagen foxx', 1, '0000-00-00 00:00:00'),
('recording', 'Recording', 'recording', 1, '0000-00-00 00:00:00'),
('restroom', 'Restroom', 'restroom', 2, '0000-00-00 00:00:00'),
('romase sex', 'Romase sex', 'romase sex', 1, '0000-00-00 00:00:00'),
('russia', 'russia', 'russia', 4, '0000-00-00 00:00:00'),
('russian', 'russian', 'russian', 4, '0000-00-00 00:00:00'),
('russian man', 'russian man', 'russian man', 1, '0000-00-00 00:00:00'),
('s4nt', 's4nt', 's4nt', 1, '0000-00-00 00:00:00'),
('sahawa', 'Sahawa', 'sahawa', 2, '0000-00-00 00:00:00'),
('school', 'school', 'school', 4, '0000-00-00 00:00:00'),
('school africa', 'School africa', 'school africa', 1, '0000-00-00 00:00:00'),
('school pon', 'school pon', 'school pon', 1, '0000-00-00 00:00:00'),
('school pronn', 'school pronn', 'school pronn', 1, '0000-00-00 00:00:00'),
('screaming', 'Screaming', 'screaming', 1, '0000-00-00 00:00:00'),
('secretary sandy', 'Secretary sandy', 'secretary sandy', 1, '0000-00-00 00:00:00'),
('sexy girl sex', 'Sexy girl sex', 'sexy girl sex', 1, '0000-00-00 00:00:00'),
('sexy girl sex nqv', 'Sexy girl sex nqv', 'sexy girl sex nqv', 1, '0000-00-00 00:00:00'),
('shemalls', 'Shemalls', 'shemalls', 1, '0000-00-00 00:00:00'),
('skinny', 'Skinny', 'skinny', 1, '0000-00-00 00:00:00'),
('slap', 'slap', 'slap', 58, '0000-00-00 00:00:00'),
('smeepsx', 'smeepsx', 'smeepsx', 1, '0000-00-00 00:00:00'),
('sneaky', 'sneaky', 'sneaky', 4, '0000-00-00 00:00:00'),
('solo', 'Solo', 'solo', 1, '0000-00-00 00:00:00'),
('somali', 'Somali', 'somali', 5, '0000-00-00 00:00:00'),
('somali porn', 'somali porn', 'somali porn', 4, '0000-00-00 00:00:00'),
('somali pornstar', 'somali pornstar', 'somali pornstar', 1, '0000-00-00 00:00:00'),
('somali wasmo', 'Somali wasmo', 'somali wasmo', 1, '0000-00-00 00:00:00'),
('somalia', 'Somalia', 'somalia', 1, '0000-00-00 00:00:00'),
('south afirica', 'south afirica', 'south afirica', 1, '0000-00-00 00:00:00'),
('sp', 'sp', 'sp', 1, '0000-00-00 00:00:00'),
('spangbang', 'spangbang', 'spangbang', 1, '0000-00-00 00:00:00'),
('spank', 'Spank', 'spank', 82, '0000-00-00 00:00:00'),
('spank cartoon', 'spank cartoon', 'spank cartoon', 1, '0000-00-00 00:00:00'),
('spank gangbang', 'Spank gangbang', 'spank gangbang', 1, '0000-00-00 00:00:00'),
('spanked', 'spanked', 'spanked', 1, '0000-00-00 00:00:00'),
('spanking', 'spanking', 'spanking', 73, '0000-00-00 00:00:00'),
('squirt', 'Squirt', 'squirt', 1, '0000-00-00 00:00:00'),
('squirting', 'squirting', 'squirting', 1, '0000-00-00 00:00:00'),
('standing', 'Standing', 'standing', 1, '0000-00-00 00:00:00'),
('student', 'student', 'student', 7, '0000-00-00 00:00:00'),
('students', 'Students', 'students', 4, '0000-00-00 00:00:00'),
('students africa', 'Students Africa', 'students africa', 1, '0000-00-00 00:00:00'),
('students fucked', 'students fucked', 'students fucked', 1, '0000-00-00 00:00:00'),
('sucking', 'sucking', 'sucking', 1, '0000-00-00 00:00:00'),
('sucking dick', 'Sucking dick', 'sucking dick', 2, '0000-00-00 00:00:00'),
('swahili', 'swahili', 'swahili', 86, '0000-00-00 00:00:00'),
('tall  gril', 'Tall  gril', 'tall  gril', 1, '0000-00-00 00:00:00'),
('tall  gril movie', 'Tall  gril Movie', 'tall  gril movie', 1, '0000-00-00 00:00:00'),
('tall  gril movie tube', 'Tall  gril Movie tube', 'tall  gril movie tube', 1, '0000-00-00 00:00:00'),
('tall  heels girls tube', 'Tall  heels girls tube', 'tall  heels girls tube', 1, '0000-00-00 00:00:00'),
('tall women', 'Tall women', 'tall women', 1, '0000-00-00 00:00:00'),
('tanzania', 'Tanzania', 'tanzania', 17, '0000-00-00 00:00:00'),
('tanzanian porn', 'Tanzanian porn', 'tanzanian porn', 1, '0000-00-00 00:00:00'),
('tanzanie', 'Tanzanie', 'tanzanie', 1, '0000-00-00 00:00:00'),
('teen', 'Teen', 'teen', 6, '0000-00-00 00:00:00'),
('teen tranny', 'Teen tranny', 'teen tranny', 1, '0000-00-00 00:00:00'),
('teen tranny tube', 'Teen tranny tube', 'teen tranny tube', 1, '0000-00-00 00:00:00'),
('threesome', 'THREESOME', 'threesome', 2, '0000-00-00 00:00:00'),
('ticher pronn', 'ticher pronn', 'ticher pronn', 1, '0000-00-00 00:00:00'),
('timide', 'timide', 'timide', 2, '0000-00-00 00:00:00'),
('tomba', 'Tomba', 'tomba', 1, '0000-00-00 00:00:00'),
('tranny', 'tranny', 'tranny', 2, '0000-00-00 00:00:00'),
('trending kenyan 2026', 'Trending kenyan 2026', 'trending kenyan 2026', 1, '0000-00-00 00:00:00'),
('twerking', 'Twerking', 'twerking', 2, '0000-00-00 00:00:00'),
('tz', 'Tz', 'tz', 1, '0000-00-00 00:00:00'),
('uganda', 'Uganda', 'uganda', 9, '0000-00-00 00:00:00'),
('uganda porn', 'Uganda porn', 'uganda porn', 1, '0000-00-00 00:00:00'),
('ugandan', 'ugandan', 'ugandan', 8, '0000-00-00 00:00:00'),
('ugandan kwezina videos', 'Ugandan Kwezina videos', 'ugandan kwezina videos', 2, '0000-00-00 00:00:00'),
('ugandan x videos', 'Ugandan x videos', 'ugandan x videos', 1, '0000-00-00 00:00:00'),
('upskirt', 'Upskirt', 'upskirt', 2, '0000-00-00 00:00:00'),
('urine', 'urine', 'urine', 1, '0000-00-00 00:00:00'),
('usa', 'usa', 'usa', 1, '0000-00-00 00:00:00'),
('valmondx1', 'Valmondx1', 'valmondx1', 1, '0000-00-00 00:00:00'),
('village', 'Village', 'village', 2, '0000-00-00 00:00:00'),
('violet myers', 'Violet Myers', 'violet myers', 1, '0000-00-00 00:00:00'),
('virgin', 'Virgin', 'virgin', 1, '0000-00-00 00:00:00'),
('voyour', 'Voyour', 'voyour', 1, '0000-00-00 00:00:00'),
('wife', 'wife', 'wife', 61, '0000-00-00 00:00:00'),
('woman', 'Woman', 'woman', 1, '0000-00-00 00:00:00'),
('xx ugand', 'Xx ugand', 'xx ugand', 1, '0000-00-00 00:00:00'),
('xxx baltasar', 'Xxx Baltasar', 'xxx baltasar', 2, '0000-00-00 00:00:00'),
('xxx nigerian student 18years', 'Xxx Nigerian student 18years', 'xxx nigerian student 18years', 2, '0000-00-00 00:00:00'),
('xxx tz', 'Xxx tz', 'xxx tz', 1, '0000-00-00 00:00:00'),
('xxx vds', 'Xxx vds', 'xxx vds', 1, '0000-00-00 00:00:00'),
('xxx video', 'Xxx video', 'xxx video', 2, '0000-00-00 00:00:00'),
('xxx za kenya', 'Xxx za kenya', 'xxx za kenya', 1, '0000-00-00 00:00:00'),
('xxxx', 'Xxxx', 'xxxx', 1, '0000-00-00 00:00:00'),
('xxxxxsoomaali', 'Xxxxxsoomaali', 'xxxxxsoomaali', 1, '0000-00-00 00:00:00'),
('xxxxxvideokenya2026', 'Xxxxxvideokenya2026', 'xxxxxvideokenya2026', 1, '0000-00-00 00:00:00'),
('xxxxxx  uganda malaya', 'Xxxxxx  Uganda malaya', 'xxxxxx  uganda malaya', 3, '0000-00-00 00:00:00'),
('xxxxxx ugandans  malaya', 'Xxxxxx Ugandans  malaya', 'xxxxxx ugandans  malaya', 3, '0000-00-00 00:00:00'),
('xxxz', 'Xxxz', 'xxxz', 1, '0000-00-00 00:00:00'),
('young', 'Young', 'young', 2, '0000-00-00 00:00:00'),
('zaawaadi', 'zaawaadi', 'zaawaadi', 1, '0000-00-00 00:00:00'),
('zulu', 'Zulu', 'zulu', 1, '0000-00-00 00:00:00'),
('zulu dance', 'Zulu dance', 'zulu dance', 1, '0000-00-00 00:00:00'),
('{search_term_string}', '{search_term_string}', '{search_term_string}', 5, '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `support_tickets`
--

CREATE TABLE `support_tickets` (
  `id` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `email` text NOT NULL,
  `message` text NOT NULL,
  `file_url` text DEFAULT NULL,
  `file_name` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` varchar(50) NOT NULL DEFAULT 'new'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `support_tickets`
--

INSERT INTO `support_tickets` (`id`, `subject`, `email`, `message`, `file_url`, `file_name`, `created_at`, `status`) VALUES
('gZdgQUTh9U1umeVib3Gs', 'Inappropriate content', 'mogambi48@gmail.com', 'hi, please add this complain to your db', 'https://storage.googleapis.com/naiporn-1180a.firebasestorage.app/support/1781203082546_Screenshot from 2026-02-09 10-22-00.png', 'Screenshot from 2026-02-09 10-22-00.png', '0000-00-00 00:00:00', 'new'),
('kBVBWQSJkSIVgKhuSdq0', 'Technical problems', 'jamesmg@cabsandmore.com', 'hi just checking thinhg out', NULL, NULL, '0000-00-00 00:00:00', 'new'),
('L3a1CfNWc10SjY9HwAHJ', 'Technical problems', 'mogambi48@icloud.com', 'hi am haveing issues creating my account', NULL, NULL, '0000-00-00 00:00:00', 'new'),
('TP1a2lrsgxeeavzCNbLj', 'Inappropriate content', 'mogambi48@gmail.com', 'hi, please add this complain to your db', 'https://storage.googleapis.com/naiporn-1180a.firebasestorage.app/support/1781203648256_Screenshot from 2026-02-09 10-22-00.png', 'Screenshot from 2026-02-09 10-22-00.png', '0000-00-00 00:00:00', 'new'),
('TZGzczRi3yk0xb8sIudc', 'Inappropriate content', 'mogambi48@icloud.com', 'Hi just testing things out.', NULL, NULL, '0000-00-00 00:00:00', 'new'),
('YVGhOK3qMHPn1t6Lfmx9', 'Inappropriate content', 'mogambi48@icloud.com', 'Hi just testing things out.', NULL, NULL, '0000-00-00 00:00:00', 'new');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(255) NOT NULL,
  `uid` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` text DEFAULT NULL,
  `country` text DEFAULT NULL,
  `city` text DEFAULT NULL,
  `relationship` text DEFAULT NULL,
  `sexual_orientation` text DEFAULT NULL,
  `website` text DEFAULT NULL,
  `education` text DEFAULT NULL,
  `about` text DEFAULT NULL,
  `watch_later` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`watch_later`)),
  `watch_history` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`watch_history`)),
  `favorites` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`favorites`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `uid`, `username`, `date_of_birth`, `gender`, `country`, `city`, `relationship`, `sexual_orientation`, `website`, `education`, `about`, `watch_later`, `watch_history`, `favorites`, `created_at`, `updated_at`) VALUES
('4cGwnx819iv4Tdj6dbn8', 'user_3HHn6HDiIuzwaBDQqOSPbPzw1s2', 'bussaca', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '[\"p65KTUDXbQI\"]', '[\"O4L2fDaNXCtRsPNpAwES\",\"PQel6LFnzW8aJoUc35tf\",\"Fc0iaVnhdZco6Hxeoijm\",\"P2BYD4rguh13likqQ7r4\"]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('eQK7zbRDG5cJE6zMxx6x', 'user_3F0jGO2RfbF2b6cejPSSkuxLzpU', 'obama', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '[\"DajLpt0rV6S\",\"Sv9FhAjmrNb\"]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('TXLE7ZPKo0yzoCBidcHV', 'user_3ExDYwPM9mG3s82574iL9UZeI3Q', 'moraa48', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '[\"dB7G1h2n97R\",\"DajLpt0rV6S\"]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
('zBFBSIWZZMziHMAANDYw', 'user_3HHmSh9WOwnte6Auwo1UmhwbjqZ', 'obama', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `videos`
--

CREATE TABLE `videos` (
  `id` varchar(255) NOT NULL,
  `video_id` varchar(255) NOT NULL,
  `title` text NOT NULL,
  `source_url` text NOT NULL,
  `thumbnail` text DEFAULT NULL,
  `views` bigint(20) NOT NULL DEFAULT 0,
  `likes` bigint(20) NOT NULL DEFAULT 0,
  `dislikes` bigint(20) NOT NULL DEFAULT 0,
  `duration` text DEFAULT NULL,
  `video_quality` text DEFAULT NULL,
  `uploader` varchar(255) DEFAULT NULL,
  `categories` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`categories`)),
  `pornstars` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`pornstars`)),
  `tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tags`)),
  `user_likes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`user_likes`)),
  `user_dislikes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`user_dislikes`)),
  `comments` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`comments`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `mux_asset_id` text DEFAULT NULL,
  `mux_playback_id` text DEFAULT NULL,
  `mux_duration` double DEFAULT NULL,
  `mux_status` varchar(50) DEFAULT NULL,
  `mux_aspect_ratio` text DEFAULT NULL,
  `mux_resolution` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `videos`
--

INSERT INTO `videos` (`id`, `video_id`, `title`, `source_url`, `thumbnail`, `views`, `likes`, `dislikes`, `duration`, `video_quality`, `uploader`, `categories`, `pornstars`, `tags`, `user_likes`, `user_dislikes`, `comments`, `created_at`, `updated_at`, `mux_asset_id`, `mux_playback_id`, `mux_duration`, `mux_status`, `mux_aspect_ratio`, `mux_resolution`) VALUES
('0wzXOnNaR4ETbTWXPgBT', 'TW131c7EHkH', 'Kenyans Again', 'https://www.eporner.com/video-TW131c7EHkH/kenyans-again/', 'https://image.mux.com/5z6jxqWH1T7Fm2RvCQ00PgeEvdSpPJave300tPtp1n4AE/thumbnail.jpg', 57375, 72, 16, '10min', '360p', 'Kenyaleaks254', '[\"Homemade\",\"Big Ass\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'hwOdgPgAiMsATFqGsTBcAimBVQ7ryCeD4v5pIgBwde8', '5z6jxqWH1T7Fm2RvCQ00PgeEvdSpPJave300tPtp1n4AE', 614, 'ready', '16:9', 'SD'),
('19HmwuxSX93kN2nzayXQ', 'Y8E0FaaEf09', 'Pretty_Selina1', 'https://www.eporner.com/video-Y8E0FaaEf09/pretty-selina1/', 'https://image.mux.com/ubKUOsSsLtlbTl2lbLn6Sj59pHSwDNPoVt4KVb9Rs2E/thumbnail.jpg', 17459, 45, 5, '7min', '720p', 'Unknown', '[\"Homemade\",\"Brunette\",\"Fetish\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'rHp02hL802mm6465SUBdLr6PzIHP01rqv5X27YnXD72p7U', 'ubKUOsSsLtlbTl2lbLn6Sj59pHSwDNPoVt4KVb9Rs2E', 432, 'ready', '3:4', 'SD'),
('1A7Bb0dVKxMYZtlxbqYM', 'KJm7KuXfx2W', 'ALICIA KENYAN', 'https://www.eporner.com/video-KJm7KuXfx2W/alicia-kenyan/', 'https://image.mux.com/ZyQcG5hi26hcQBhcX5lqMMoVm4vnfDiZgGEDamgLu7c/thumbnail.jpg', 112198, 221, 34, '36min', '1440p(2K)', 'Mkorofi', '[\"Homemade\",\"Masturbation\",\"Brunette\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'qogw1BA39Zz3Nj01g72V0202olnSmXYKQA006M02uXI276r8', 'ZyQcG5hi26hcQBhcX5lqMMoVm4vnfDiZgGEDamgLu7c', 2132, 'ready', '203:360', 'SD'),
('1KkZ34AWZ75fzOqPlFCG', 'srNy55uVYq9', 'Amateur Big Ass', 'https://www.eporner.com/video-srNy55uVYq9/amateur-big-ass/', 'https://image.mux.com/57OSlcQBGKNm8RoMf9TRQU7LM01yreUKXIpWA1F5M01No/thumbnail.jpg', 7993, 27, 4, '5min', '720p', 'ec_carter', '[\"Ebony\",\"Outdoor\",\"Uncategorized\"]', '[]', '[]', '[\"user_3HXNUrk2Og36ZtvAntEADqe2GLg\"]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'qm00cIVU4oYelcPAjFOMOb5GAvobpSD5NtszjZ01j3XqU', '57OSlcQBGKNm8RoMf9TRQU7LM01yreUKXIpWA1F5M01No', 276, 'ready', '16:9', 'HD'),
('1s2jZrgdfk8SOu2fQlWh', 'ymUzgZhSIVe', 'PlayHouse Episode 3', 'https://www.eporner.com/video-ymUzgZhSIVe/playhouse-episode-3/', 'https://image.mux.com/jrtCqP5bPpYVRxYaQCU00I7nMVOWOFmqIggLwS9HpbZE/thumbnail.jpg', 28926, 53, 9, '22min', '720p', 'Mkorofi', '[\"Blowjob\",\"Homemade\",\"Handjob\",\"Group Sex\",\"Creampie\",\"Interracial\",\"MILF\",\"Striptease\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'VTr2e3C02imIe9QTQO1yCnXs6TziEd91Bf01PIfcjpER8', 'jrtCqP5bPpYVRxYaQCU00I7nMVOWOFmqIggLwS9HpbZE', 1330, 'ready', '137:240', 'SD'),
('2gxsweX1glxSQRkLy0ur', 'zpDjPqmV97k', 'Kenyan Youth Fucking', 'https://www.eporner.com/video-zpDjPqmV97k/kenyan-youth-fucking/', 'https://image.mux.com/yI7NmkKL3lOzJtMrNCwLwff01b2jZ2cBs8hmnQ6INQ6w/thumbnail.jpg', 51572, 114, 13, '13min', '480p', 'Gholic67', '[\"Cumshot\",\"Big Dick\",\"Blowjob\",\"Ebony\",\"Students\",\"Big Tits\",\"Big Ass\",\"Interracial\",\"BBW\"]', '[]', '[]', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'dlqTfABS5avWpOfTl1hniTG00BFOmlXvUPwskDkvL9MQ', 'yI7NmkKL3lOzJtMrNCwLwff01b2jZ2cBs8hmnQ6INQ6w', 794, 'ready', '71:40', 'SD'),
('2skYY5lA7NeUEeWGzyk4', 'mbk3gOxac9R', 'Kenyan Petite Cheating On Boyfriend Got Recorded In An Homemade Sextape', 'https://www.eporner.com/video-mbk3gOxac9R/kenyan-petite-cheating-on-boyfriend-got-recorded-in-an-homemade-sextape/', 'https://image.mux.com/e2aDC9B8rRvNw5UzLWdFzOVygZbU02wN8EFke8LOJqm00/thumbnail.jpg', 18657, 23, 2, '7min', '720p', 'Kenyaleaks254', '[\"Teen\",\"Amateur\",\"Ebony\",\"Big Tits\",\"Petite\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'evqRBEs100ggR9y7IGTQD1CHepj01QIvwc00IbkgXtpwmg', 'e2aDC9B8rRvNw5UzLWdFzOVygZbU02wN8EFke8LOJqm00', 404, 'ready', '101:180', 'SD'),
('2U8OTJ8qPN4bn3Ayuu7h', 'DajLpt0rV6S', 'Kenyan Mylf Fucked By Maid', 'https://www.eporner.com/video-DajLpt0rV6S/kenyan-mylf-fucked-by-maid/', 'https://image.mux.com/hXwOTcq77Xg00gVZWwB01TmutUbkQlhFjnWBU2yMhPtL00/thumbnail.jpg', 64910, 147, 9, '15min', '480p', 'Porn254', '[\"Homemade\",\"Big Ass\",\"BBW\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'WmihFjEQ00UTptAu3WsfVjE302q1ogxbf63MoWdPgQkZo', 'hXwOTcq77Xg00gVZWwB01TmutUbkQlhFjnWBU2yMhPtL00', 911, 'ready', '71:40', 'SD'),
('3lVPBrnnerDUE8RPBAwf', 'XSRtbcWzEdz', 'Tele 4', 'https://www.eporner.com/video-XSRtbcWzEdz/tele-4/', 'https://image.mux.com/liy21Lw8Z02fCZ9GgkiOt2ORBQSZ8X022ifFsdUbQ0202k00/thumbnail.jpg', 4203, 11, 2, '8min', '480p', 'ec_carter', '[\"Ebony\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'WS76LrSzA2PLg597fWEO017Yn8QEyOIAcolCAGUv2IXA', 'liy21Lw8Z02fCZ9GgkiOt2ORBQSZ8X022ifFsdUbQ0202k00', 451, 'ready', '37:24', 'SD'),
('3TgT4aZ8p90EqAfajFDT', 'xAXe3JpKh7L', 'Naija Babe Creampied', 'https://www.eporner.com/video-xAXe3JpKh7L/naija-babe-creampied/', 'https://image.mux.com/8oPcn027T4xHBPTc3vHhBlg1QitPZf9n1nDnuSZxtYCg/thumbnail.jpg', 64320, 193, 27, '60min', '720p', 'AfricanHub', '[\"Amateur\",\"Cumshot\",\"Ebony\",\"Homemade\",\"Big Tits\",\"Brunette\",\"Big Ass\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '01i02pI02rW1kvu8wZ1CRhc5nmfABBC2hCakVarVjprJIo', '8oPcn027T4xHBPTc3vHhBlg1QitPZf9n1nDnuSZxtYCg', 3618, 'ready', '16:9', 'HD'),
('3zK9Cx1dODc6leQC47Ki', 'aoKcm01Y9Ur', 'KE Slut Giving It Up To Mzungu', 'https://www.eporner.com/video-aoKcm01Y9Ur/ke-slut-giving-it-up-to-mzungu/', 'https://image.mux.com/OpoCmBKKCtmWu01bDnfAZxm56E4RgX1kp9F602R6bVHdw/thumbnail.jpg', 8222, 27, 2, '10min', '480p', 'lecoc18', '[\"Ebony\",\"Brunette\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'Vs8YzOlWh6n1Sva00B7pH16SRImp2tpMzGSusDpJ00ICM', 'OpoCmBKKCtmWu01bDnfAZxm56E4RgX1kp9F602R6bVHdw', 572, 'ready', '427:240', 'SD'),
('4qpaJtLFpEVzsJOVEAUK', 'L56y1EqR0pU', 'Outdoor Sex', 'https://www.eporner.com/video-L56y1EqR0pU/outdoor-sex/', 'https://image.mux.com/K5l41ZW4CU7mI7vlHbUjLzJWCSjjvOy2L5kt7QebjG4/thumbnail.jpg', 3916, 4, 1, '11min', '360p', 'ec_carter', '[\"Ebony\",\"Outdoor\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'lJkFw2GrWZYaH5Tp7KaBa3DOqoluKPL6r02zlFPLssOY', 'K5l41ZW4CU7mI7vlHbUjLzJWCSjjvOy2L5kt7QebjG4', 675, 'ready', '17:30', 'SD'),
('6bCEsUleDJQS6Yhv63jR', 'mwYFImlRoup', 'She Will Always Be The Goat Of Dicksucking - Kelly Starr', 'https://www.eporner.com/video-mwYFImlRoup/she-will-always-be-the-goat-of-dicksucking/', 'https://image.mux.com/QjRI9vnCvdgU4BMcRG9KCUIZ9HdjjwQ82wNmnfsCW2k/thumbnail.jpg', 152964, 514, 32, '23min', '1080p', 'siaka237', '[\"Anal\",\"Cumshot\",\"Big Dick\",\"Blowjob\",\"Ebony\",\"Big Tits\",\"Brunette\",\"HD Porn 1080p\",\"Big Ass\",\"BBW\",\"Pornstar\",\"HD Sex\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'F2hPoGctFbUMTKKcYX02n02c1Yz9ka9T202bnK5I02TCFwA', 'QjRI9vnCvdgU4BMcRG9KCUIZ9HdjjwQ82wNmnfsCW2k', 1384, 'ready', '16:9', 'HD'),
('76sSCFNeG40lhvC4CXRf', 'RLUP4czVLop', 'Dahlia8 Kenyan', 'https://www.eporner.com/video-RLUP4czVLop/dahlia8-kenyan/', 'https://image.mux.com/QeMYaQfIYuBBO1CxNo4pUGMwE5g004W5etFk8XgpEjHQ/thumbnail.jpg', 2799, 7, 0, '2min', '1080p', 'nick_54', '[\"Amateur\",\"Ebony\",\"Homemade\",\"Masturbation\",\"Toys\",\"Brunette\",\"HD Porn 1080p\",\"Webcam\",\"Petite\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '3VnJlH1hhPlPQvpTDtMQXgrYA68rjE01lRoPbECpPalI', 'QeMYaQfIYuBBO1CxNo4pUGMwE5g004W5etFk8XgpEjHQ', 146, 'ready', '3:4', 'HD'),
('8Gl95U1ji6MafOtzSP0D', 'xQOkUHk9yhO', '01 Colombian Muse', 'https://www.eporner.com/video-xQOkUHk9yhO/01-colombian-muse/', 'https://image.mux.com/u2wVLd7ccj02Akh34DwBWG8alLOIKDim8xQ01HE501Hqxs/thumbnail.jpg', 478790, 1027, 123, '35min', '1080p', 'Toren1918', '[\"Amateur\",\"Anal\",\"Public\",\"Masturbation\",\"Toys\",\"Brunette\",\"HD Porn 1080p\",\"Big Ass\",\"Interracial\",\"Latina\",\"Webcam\",\"BBW\",\"Pornstar\",\"HD Sex\"]', '[\"Lissa Aires\"]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'Xy7Qbk00i3oQDx972Iui01FSxJed6XQDNc5T00fSNEO6gs', 'u2wVLd7ccj02Akh34DwBWG8alLOIKDim8xQ01HE501Hqxs', 2074, 'ready', '959:540', 'HD'),
('8kGziKciO4fHilfFUMLz', '18SMOOlS5U6', 'Kenyan Babes Cooked In Kitchen', 'https://www.eporner.com/video-18SMOOlS5U6/kenyan-babes-cooked-in-kitchen/', 'https://image.mux.com/DihJJbWNcmJQa5ecwrF1zufnOTPPs9kvkaxzp8rKGCA/thumbnail.jpg', 54240, 94, 14, '19min', '720p', 'Mari28672380', '[\"Teen\",\"Hardcore\",\"Ebony\",\"Housewives\",\"Big Ass\",\"Creampie\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'sZL401ni38coVZCqOErE7pJDhSNptWjrmZFewrI0242ao', 'DihJJbWNcmJQa5ecwrF1zufnOTPPs9kvkaxzp8rKGCA', 1136, 'ready', '16:9', 'HD'),
('8XlmO8yAVKtt4UuVtBEw', 'FNPzIBECryF', 'Naked African Girls From Kenya Country', 'https://www.eporner.com/video-FNPzIBECryF/naked-african-girls-from-kenya-country/', 'https://image.mux.com/qBWwUQG434ugykmnR1EwWuOuGXcJTyx02AmJ8lcJw001M/thumbnail.jpg', 27542, 55, 8, '7min', '480p', 'pornrussian', '[\"Asian\",\"Homemade\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'kUygDTfIuWkpQWo7DaAVZ02dmdTqBeskRW17iEyq4hIw', 'qBWwUQG434ugykmnR1EwWuOuGXcJTyx02AmJ8lcJw001M', 440, 'ready', '37:48', 'SD'),
('9rkCtJF7Fg9P7ox9NB5p', '7SGkNKvcx2x', 'Aunty Sumy', 'https://www.eporner.com/video-7SGkNKvcx2x/aunty-sumy/', 'https://image.mux.com/3VpC2qiKTiSUpAiGRHkHfqtrpaf00q6bwtTK3PzIrZE4/thumbnail.jpg', 11855, 34, 2, '251min', '720p', 'blackana', '[\"Amateur\",\"Anal\",\"Big Dick\",\"Ebony\",\"Homemade\",\"Brunette\",\"Webcam\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'KRVTOo4l4i1s8vWAyppOTQVSVsBysGlzMcQeHgdfnQA', '3VpC2qiKTiSUpAiGRHkHfqtrpaf00q6bwtTK3PzIrZE4', 830, 'ready', '3:4', 'SD'),
('a0k4qhIQCGX0Snepdr5N', 'PRXSOUVRD5E', 'Maya Undressing Ass Nudes Somali Porn In Kenya, Tanzania, Ethiopia, London, South Africa, Nigeria', 'https://www.eporner.com/video-PRXSOUVRD5E/maya-undressing-ass-nudes-somali-porn-in-kenya-tanzania-ethiopia-london-south-africa-nigeria/', 'https://image.mux.com/CZF9IqqwE2fleveyJ8w2WvbwCLCP238D8y8EiWT6tC8/thumbnail.jpg', 47192, 81, 8, '2min', '1080p', 'Goshe2', '[\"Cumshot\",\"Big Dick\",\"Ebony\",\"Lingerie\",\"Big Ass\",\"Striptease\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'k7XGNpWammKNjE8IneAd01xMh02Z9X00xCoxsnTrn0135V8', 'CZF9IqqwE2fleveyJ8w2WvbwCLCP238D8y8EiWT6tC8', 94, 'ready', '76:135', 'HD'),
('apqKtaztv3lFxR13fp7c', 'NNLMlQvWmQo', 'Morning Glory Ebony Couple', 'https://www.eporner.com/video-NNLMlQvWmQo/morning-glory-ebony-couple/', 'https://image.mux.com/4sHz6021MbiyboK37B2ISLQse2JUJJrv4kk017ljex1ss/thumbnail.jpg', 3792, 10, 2, '21min', '480p', 'truthsniper', '[\"Amateur\",\"Hardcore\",\"Ebony\",\"Homemade\",\"Sleep\",\"Brunette\",\"Big Ass\",\"For Women\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'aDt3lCGV018YqKCJRKskW1ob29iZimKwasAlb8eyJXD00', '4sHz6021MbiyboK37B2ISLQse2JUJJrv4kk017ljex1ss', 1234, 'ready', '427:240', 'SD'),
('bGGgZCDDAKjQQuVSLP3X', 'InEb6e03hRt', 'Somali Pornstar Fucking Tanzanian Maid Gir ROUGH And L RAW', 'https://www.eporner.com/video-InEb6e03hRt/somali-pornstar-fucking-tanzanian-maid-gir-rough-and-l-raw/', 'https://image.mux.com/zrw5T8gFzun17UXRYnyRsSFIDt2ImLY1hA01vklDcZEo/thumbnail.jpg', 43906, 119, 36, '3min', '720p', 'Goldenshaft007', '[\"Teen\",\"Amateur\",\"Hardcore\",\"Big Dick\",\"Ebony\",\"Students\",\"Hotel\",\"Petite\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'tePChrlyx1jV01Y00EGNrZ4FTl5JVyFuLCdplKA7S8nKo', 'zrw5T8gFzun17UXRYnyRsSFIDt2ImLY1hA01vklDcZEo', 154, 'ready', '16:9', 'HD'),
('Ct55iZ3o3CIuOwzwuaZF', 'SLhKaYKwPIn', 'Kenyan Mature Curvy Neighbour Got Introduced Into Porn And Fucked At Club Liddos, Someone\'s Wife', 'https://www.eporner.com/video-SLhKaYKwPIn/kenyan-mature-curvy-neighbour-got-introduced-into-porn-and-fucked-at-club-liddos-someone-s-wife/', 'https://image.mux.com/fUnxKFiw1RqiPH8sD4nUmXlk02KlEd1wN89NfeTbLP5U/thumbnail.jpg', 15939, 17, 7, '2min', '480p', 'Kenyaleaks254', '[\"Threesome\",\"Ebony\",\"Mature\",\"Big Tits\",\"Big Ass\",\"MILF\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'MkZQmWC01sJyVMV1SyBMBDOlEj00UoOI1BeKsVsX4F4v8', 'fUnxKFiw1RqiPH8sD4nUmXlk02KlEd1wN89NfeTbLP5U', 126, 'ready', '9:16', 'SD'),
('cvShJaLbxvM20ZoJERfd', 'NDhMkIBQSud', 'Dread Twins', 'https://www.eporner.com/video-NDhMkIBQSud/dread-twins/', 'https://image.mux.com/b11TChwu8WIkKbteD8XHWp3HlkV2Rjx7oIxYOR4jg9c/thumbnail.jpg', 26897, 89, 2, '15min', '720p60fps', 'circa1992', '[\"Amateur\",\"Cumshot\",\"Hardcore\",\"Lesbian\",\"Ebony\",\"Homemade\",\"POV\",\"Hotel\",\"Blonde\",\"Brunette\",\"Redhead\",\"Interracial\",\"60 FPS\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'TtEm4NiK7Vz8dC1ZU79R3h3SIOm1aCiNllRMsftgyUE', 'b11TChwu8WIkKbteD8XHWp3HlkV2Rjx7oIxYOR4jg9c', NULL, 'preparing', NULL, NULL),
('dJO29LJzNhwCjblDQJ2O', 'ZzObcQkZkrF', 'Kenyan Chick Screwed', 'https://www.eporner.com/video-ZzObcQkZkrF/kenyan-chick-screwed/', 'https://image.mux.com/7ufqQW9xnr5pvczFnVsPD01rNnJWp7UGlfIsYI00CfOXE/thumbnail.jpg', 16640, 32, 6, '12min', '480p', 'Gholic67', '[\"Ebony\",\"Homemade\",\"Masturbation\",\"Big Ass\",\"Webcam\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'LuJzr19nUF8VgkfG773im7cytPtbuoiIKgvpbygkPcg', '7ufqQW9xnr5pvczFnVsPD01rNnJWp7UGlfIsYI00CfOXE', 740, 'ready', '3:4', 'SD'),
('Dm7SEhcqTxZlA8OqEvDL', 'MWmBmcggx3O', 'Kenyan Ebony Teen With Big Tits Fucked Good', 'https://www.eporner.com/video-MWmBmcggx3O/kenyan-ebony-teen-with-big-tits-fucked-good/', 'https://image.mux.com/zsEmjncNpI0201dhLgrnn9A5xoL201iOUF02gbL5i01x6008k/thumbnail.jpg', 37972, 49, 13, '22min', '1080p', 'rokkie', '[\"Homemade\",\"Handjob\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '02IzxClhCO4GNyW4n1fsKK01VR4YwVaGC02TnBx1Tfpi3U', 'zsEmjncNpI0201dhLgrnn9A5xoL201iOUF02gbL5i01x6008k', 1298, 'ready', '427:240', 'SD'),
('DnamwQ5FWpJpDISjYVZw', 'rDTguheltDO', 'Tessa Thomas [4K]', 'https://www.eporner.com/video-rDTguheltDO/tessa-thomas-4k/', 'https://image.mux.com/E00A7YJiwmiDJQ4OpDTkTEvVK6rSAu01ECEywMbWx001Ds/thumbnail.jpg', 58977, 175, 18, '22min', '2160p(4K)60fps', 'BIGASSMILFHQ', '[\"Cumshot\",\"Blowjob\",\"Ebony\",\"Outdoor\",\"Brunette\",\"Big Ass\",\"Interracial\",\"MILF\",\"Pornstar\",\"60 FPS\",\"4K Ultra HD\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'pnHEfJ6UT6Bp6QAu00epp2JpQZeiNkKnca8fsyoxN19Q', 'E00A7YJiwmiDJQ4OpDTkTEvVK6rSAu01ECEywMbWx001Ds', NULL, 'preparing', NULL, NULL),
('Fc0iaVnhdZco6Hxeoijm', 'RogYzsEjorN', 'Fucking The Neighbors Wife', 'https://www.eporner.com/video-RogYzsEjorN/fucking-the-neighbors-wife/', 'https://image.mux.com/1v60299r4leFPj4TPojHj2nkgLkIHGnocwQB02RxFImUs/thumbnail.jpg', 84418, 252, 23, '21min', '720p', 'STALLION_5', '[\"Hardcore\",\"Big Dick\",\"Ebony\",\"Homemade\",\"Mature\",\"Big Ass\",\"MILF\",\"BBW\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'B39l2ofFnlpkEkkxt9jrljA02302ZqOyg00Sph2QInLVDo', '1v60299r4leFPj4TPojHj2nkgLkIHGnocwQB02RxFImUs', 1243, 'ready', '16:9', 'HD'),
('FlZ5zDDLt6m0Q4EKPD5Q', 'GWeDPxXj7S7', 'Baikoko Dance - Uswahilini', 'https://www.eporner.com/video-GWeDPxXj7S7/baikoko-dance-uswahilini/', 'https://image.mux.com/50200BN01D801dxX4z02UPNnNF013GIL32MfQK4PY427tPbts/thumbnail.jpg', 24019, 95, 12, '7min', '480p', 'Mimiwewe71', '[\"Anal\",\"Ebony\",\"Public\",\"Group Sex\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'gukP3JZe008UYiHJKTADFEBYcZSCUdxMyM1YSV2xITJ8', '50200BN01D801dxX4z02UPNnNF013GIL32MfQK4PY427tPbts', 439, 'ready', '107:60', 'SD'),
('gBkesvSlK0prKYTa8oR0', 'mmrDqUZGIZH', 'Kenyan And Somali Goddesses Enjoy Hot Lesbian Sex', 'https://www.eporner.com/video-mmrDqUZGIZH/kenyan-and-somali-goddesses-enjoy-hot-lesbian-sex/', 'https://image.mux.com/v9pceMmkZCQEvgjv3mzVWGFZj01quhXYLX8rKR8AZcUo/thumbnail.jpg', 31309, 73, 8, '33min', '720p', 'tyrionlance44', '[\"Homemade\",\"Toys\",\"Petite\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'Q02PqQY02uo8PGqkyu2mbDD53NVj01fLvFWnIMGvutWHrM', 'v9pceMmkZCQEvgjv3mzVWGFZj01quhXYLX8rKR8AZcUo', 1974, 'ready', '427:240', 'SD'),
('GlhBT6KU7NoO3jD6e9X2', 'DE3wb19nhiF', 'Nairobi Fuck - Zaawaadi', 'https://www.eporner.com/video-DE3wb19nhiF/nairobi-fuck/', 'https://image.mux.com/CsthKvUPCRr4FHqyp772vzTECAqZJymzlOTMRdo87VU/thumbnail.jpg', 49635, 117, 18, '56min', '1440p(2K)60fps', 'hunterleematt', '[\"Cumshot\",\"Blowjob\",\"Ebony\",\"POV\",\"Big Ass\",\"Interracial\",\"Pornstar\",\"60 FPS\",\"4K Ultra HD\",\"VR Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '4hz1bZaMcHUHGH6Bv4eU3RrCdx6x1O5eHnzaGyOICx00', 'CsthKvUPCRr4FHqyp772vzTECAqZJymzlOTMRdo87VU', 3363, 'ready', '2:1', 'SD'),
('GqDM0jwAthz2upR9SiGL', 'RnRS4w8zIJX', 'THIS BITCH KNOWS SUCK', 'https://www.eporner.com/video-RnRS4w8zIJX/this-bitch-knows-suck/', 'https://image.mux.com/kyBPGllgF1B8WZJUrmL7Wfe8m017nmRRxK02Mep02Hbr8k/thumbnail.jpg', 18816, 75, 3, '19min', '720p60fps', 'Dre1215', '[\"Teen\",\"Anal\",\"Cumshot\",\"Big Dick\",\"Blowjob\",\"Ebony\",\"POV\",\"Brunette\",\"Big Ass\",\"Creampie\",\"60 FPS\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'QhOBb3VfiABfw1K49tXkVk3caM78lq00jR2DCVchMfas', 'kyBPGllgF1B8WZJUrmL7Wfe8m017nmRRxK02Mep02Hbr8k', 1164, 'ready', '16:9', 'HD'),
('GTBYT3GObM5xRJnvaK6E', 'ftps0rhYprA', 'Ugandan Porn African Sex', 'https://www.eporner.com/video-ftps0rhYprA/ugandan-porn-african-sex/', 'https://image.mux.com/rrPNeIhADEZNzwhYgO02Yp3Z7k3YCTVdyoNKPhhr4GhI/thumbnail.jpg', 15494, 38, 2, '14min', '720p', 'vichh', '[\"Anal\",\"Big Dick\",\"Blowjob\",\"Homemade\",\"Fat\",\"Brunette\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'DGil8cCnQ9Oz22giaX2AwfRq40178ICSdUUa4R6uxZY8', 'rrPNeIhADEZNzwhYgO02Yp3Z7k3YCTVdyoNKPhhr4GhI', 847, 'ready', '427:240', 'SD'),
('GtgDAnQ48IdcwCJMIGSc', 'Qvnzpg65Yzs', 'He Loves After Every Argument', 'https://www.eporner.com/video-Qvnzpg65Yzs/he-loves-after-every-argument/', 'https://image.mux.com/1lqRRJYBAvpDTN6hJP3a7xFXsWHjY4e01qnPJNtUbFn00/thumbnail.jpg', 8160, 17, 6, '11min', '1080p', 'Localamateurs', '[\"Amateur\",\"Hardcore\",\"Blowjob\",\"Ebony\",\"Mature\",\"Big Tits\",\"Brunette\",\"HD Porn 1080p\",\"Big Ass\",\"Creampie\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'N7XWy8fAaZE1701XGtZP88mLHDw1GOARVJpnNcEQZScg', '1lqRRJYBAvpDTN6hJP3a7xFXsWHjY4e01qnPJNtUbFn00', 685, 'ready', '16:9', 'HD'),
('hB6kt3FHzafC04wWXWLV', 'p65KTUDXbQI', 'Kenyan Sexy Girl Faith Chemboi Leaked Video', 'https://www.eporner.com/video-p65KTUDXbQI/kenyan-sexy-girl-faith-chemboi-leaked-video/', 'https://image.mux.com/ACfByvCpjUKbFdszdq00pQKz202KI3JLbDpy93fV02XcA4/thumbnail.jpg', 51039, 99, 23, '1min', '480p', 'SamiraQurux007', '[\"Hardcore\",\"Ebony\",\"Mature\",\"Masturbation\",\"Lingerie\",\"Brunette\",\"For Women\",\"Petite\",\"Pornstar\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'LLrX01Dtvd1ssWtECMIEt4PJhK0292vWNH3gWWPkcs5I4', 'ACfByvCpjUKbFdszdq00pQKz202KI3JLbDpy93fV02XcA4', 830, 'ready', '3:4', 'SD'),
('Hvg1t2xWF6jTLDFEFVPf', 'oJp4rnbQgCY', 'Kenyan Milf Fucked For Money', 'https://www.eporner.com/video-oJp4rnbQgCY/kenyan-milf-fucked-for-money/', 'https://image.mux.com/WLz7nh5I0101jAnMCkewT2MM00X4d4o3zKP5tuDKVMDb0000/thumbnail.jpg', 30808, 66, 6, '9min', '1080p', 'Mkorofi', '[\"Amateur\",\"Cumshot\",\"Big Dick\",\"Ebony\",\"Homemade\",\"Fat\",\"Big Ass\",\"Creampie\",\"MILF\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'DPFi26gBiV2RjLSgQwpP74pF026oFTRoeV3EVpnprrjQ', 'WLz7nh5I0101jAnMCkewT2MM00X4d4o3zKP5tuDKVMDb0000', 533, 'ready', '16:9', 'HD'),
('i0gvRhyiRHySTlKEkXEs', 'Fsn20CQwci6', 'Kenyans Enjoying A Threesome With A Big Huge Cock. Part 2', 'https://www.eporner.com/video-Fsn20CQwci6/kenyans-enjoying-a-threesome-with-a-big-huge-cock-part-2/', 'https://image.mux.com/lTlevWuRFFTYI8PnkI837oKyb2AiM9L3TDKyrw701WjQ/thumbnail.jpg', 9183, 11, 1, '18min', '720p', 'Kenyaleaks254', '[\"Big Dick\",\"Ebony\",\"Mature\",\"Big Tits\",\"Big Ass\",\"MILF\",\"Petite\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'cBEU47IqcuqAB00Jc02F01ExbeDsvu5givd02yM7wBn1lEI', 'lTlevWuRFFTYI8PnkI837oKyb2AiM9L3TDKyrw701WjQ', 1095, 'ready', '203:360', 'SD'),
('i7TnnU9ZYXb0L2vRKisU', 'rG4iYC3qjL5', 'Kenyan Black Ass Loves Big Dick', 'https://www.eporner.com/video-rG4iYC3qjL5/kenyan-black-ass-loves-big-dick/', 'https://image.mux.com/m3JYeD003nQbzeWj52onGMHIbJ5c2OmX4yqKYvda6cZg/thumbnail.jpg', 4725, 6, 1, '12min', '480p', 'Mimiwewe71', '[\"Hardcore\",\"Big Dick\",\"Homemade\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'euMA5VPfyCO00SqoivfubT7on28bpakc01zToRsDS53hw', 'm3JYeD003nQbzeWj52onGMHIbJ5c2OmX4yqKYvda6cZg', 726, 'ready', '9:16', 'SD'),
('I9q6AXFNY3s4Ivt7zyBI', '1qpfSzPx0hf', 'Bad Food Great Buns', 'https://www.eporner.com/video-1qpfSzPx0hf/bad-food-great-buns/', 'https://image.mux.com/GVOsuyDhGvHSlvslgiekxJpfoN02Yj1n6zF9DQ7XUHxc/thumbnail.jpg', 19348, 106, 2, '30min', '2160p(4K)', 'Stokin1', '[\"Blowjob\",\"Ebony\",\"Mature\",\"Fat\",\"Big Tits\",\"POV\",\"Brunette\",\"Big Ass\",\"MILF\",\"Fetish\",\"BBW\",\"4K Ultra HD\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'XelkhZrjBldiLZ02wa2diw02bSqtvSGmzpR7m00I8pL8JA', 'GVOsuyDhGvHSlvslgiekxJpfoN02Yj1n6zF9DQ7XUHxc', 1795, 'ready', '16:9', 'HD'),
('icvI2FabqnI5blS7hXEa', 'CFinLP1TYKc', 'Uahdajs', 'https://www.eporner.com/video-CFinLP1TYKc/uahdajs/', 'https://image.mux.com/us7OcqDaWZvMBrcyYkXBwZZQExqWVrzmyugmXvIOTxM/thumbnail.jpg', 19231, 53, 6, '11min', '240p', 'ec_carter', '[\"Blowjob\",\"Ebony\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '02fFfuLDzYF6RQi1kySqhgx72cXnpzaiKJWaEtHWu4IQ', 'us7OcqDaWZvMBrcyYkXBwZZQExqWVrzmyugmXvIOTxM', 672, 'ready', '71:40', 'SD'),
('IjezvFCroQmY7KnnhbDE', 'syzdMsHAH1r', 'Kenyan Sugar Daddy Fucks Young Lady In A Lodging', 'https://www.eporner.com/video-syzdMsHAH1r/kenyan-sugar-daddy-fucks-young-lady-in-a-lodging/', 'https://image.mux.com/ONoc8Bw8UtV011HxJdPvWUXaJvBBsSc7VVmY9g3QQ62o/thumbnail.jpg', 56315, 87, 17, '6min', '480p', 'Gholic67', '[\"Big Dick\",\"Homemade\",\"Older Men\",\"Hotel\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 's3RD6N7xVmLZ7V28LozkxfvMAtlv9HO6v02QnXU02PqgA', 'ONoc8Bw8UtV011HxJdPvWUXaJvBBsSc7VVmY9g3QQ62o', 362, 'ready', '11:20', 'SD'),
('ikbYLStq7ys7sekEMCU5', '0shnfAunZnx', 'Ebony Ass6', 'https://www.eporner.com/video-0shnfAunZnx/ebony-ass6/', 'https://image.mux.com/lvtnvXbkQsXEGkYAq5xNatK1L1AZZjdFBbfZzZ6LsuM/thumbnail.jpg', 27853, 78, 11, '14min', '480p', 'rockyrow', '[\"Anal\",\"Homemade\",\"Brunette\",\"Big Ass\",\"Latina\",\"Webcam\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'eDyazbv01efdjXOPGKZUf33VrEhFZJCq5aAoRvx3Uq7U', 'lvtnvXbkQsXEGkYAq5xNatK1L1AZZjdFBbfZzZ6LsuM', 830, 'ready', '3:4', 'SD'),
('IKsWL8hMSueSv3hqWLL0', 'CVOK9akJubD', 'Milf Big Ass - Kathy Deep', 'https://www.eporner.com/video-CVOK9akJubD/milf-big-ass/', 'https://image.mux.com/oT4dmlHOvaa2RHpi6hGC2I4S800JjXQB98701S3FcSRuQ/thumbnail.jpg', 1029441, 2739, 249, '38min', '720p', 'fucklver', '[\"Big Dick\",\"Fat\",\"Big Tits\",\"Blonde\",\"Big Ass\",\"MILF\",\"Pornstar\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'xBrU5j85o3kYCTtbENZnwgUbsONSkbCFUWdL2HtR500U', 'oT4dmlHOvaa2RHpi6hGC2I4S800JjXQB98701S3FcSRuQ', 2283, 'ready', '16:9', 'HD'),
('itopzpLQGrtZ8THYwPzi', 'YRPYrdDcDHp', 'Kenyan Threesome Couple 1', 'https://www.eporner.com/video-YRPYrdDcDHp/kenyan-threesome-couple-1/', 'https://image.mux.com/bdM4eNOF13QrA1UfimCSOGajt8MjI1j3m52RUDgPCHk/thumbnail.jpg', 77657, 157, 27, '20min', '720p', 'tyrionlance44', '[\"Amateur\",\"Threesome\",\"Ebony\",\"Homemade\",\"Big Tits\",\"Group Sex\",\"Brunette\",\"Big Ass\",\"Orgy\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '116PPXM2x6R2JAQarjGh5iAUEFFxWnSBpuEvKqZhxq8', 'bdM4eNOF13QrA1UfimCSOGajt8MjI1j3m52RUDgPCHk', 1174, 'ready', '16:9', 'HD'),
('iVzg10SpdPH2DTlEHStH', '8WrXnDePgsc', 'UGANDA - Porn Videos', 'https://www.eporner.com/video-8WrXnDePgsc/uganda-porn-videos/', 'https://image.mux.com/G2ip6r1zSot00pESibJBLpbE8TleI01i2X902I6xNT008ZQ/thumbnail.jpg', 18181, 51, 5, '19min', '480p', 'sheryna2ci', '[\"Teen\",\"Big Dick\",\"Ebony\",\"Big Tits\",\"Big Ass\",\"Small Tits\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'N00RYig01XohWm3Xred02pw11wpQg4sQ68t02uZ1qD4dyWw', 'G2ip6r1zSot00pESibJBLpbE8TleI01i2X902I6xNT008ZQ', 1160, 'ready', '427:240', 'SD'),
('iwNAgu3w1VmKKkLK8vxP', 'VCy3HIIp79f', 'Kenyan Webcam Lucky Dude Fucks Four Big Ass Women', 'https://www.eporner.com/video-VCy3HIIp79f/kenyan-webcam-lucky-dude-fucks-four-big-ass-women/', 'https://image.mux.com/uoqQ0201idIrO0002oKUJmefAE4OPcwE16HKdV029dQywABc/thumbnail.jpg', 51691, 86, 21, '31min', '480p', 'Kenyaleaks254', '[\"Ebony\",\"Mature\",\"Big Tits\",\"Big Ass\",\"MILF\",\"Webcam\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'xJllFOC4InW6NEUeyZq8ZS3ojkRYi5XNeKFIfCZIhtY', 'uoqQ0201idIrO0002oKUJmefAE4OPcwE16HKdV029dQywABc', 1840, 'ready', '9:5', 'SD'),
('j9i6Y5Ksh3UYqFcGWHz6', 'hL7hMqToFhC', 'Ebony Black Hotties 551', 'https://www.eporner.com/video-hL7hMqToFhC/ebony-black-hotties-551/', 'https://image.mux.com/6iWtxKt02sGfiF00tBAwR02G2CvSHQKrxyvWhU8MxAT7EM/thumbnail.jpg', 17050, 52, 5, '33min', '1080p', 'Kermix77', '[\"Teen\",\"Hardcore\",\"Lesbian\",\"Ebony\",\"Mature\",\"Masturbation\",\"Brunette\",\"HD Porn 1080p\",\"Big Ass\",\"Small Tits\",\"MILF\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'f7ys85m0001btA01kbuR5H01bN4QOuB9mN98D00aUAnyqxQM', '6iWtxKt02sGfiF00tBAwR02G2CvSHQKrxyvWhU8MxAT7EM', 2009, 'ready', '16:9', 'HD'),
('JAW8We4yfiq7cyCvAG6G', 'uabpvUOA9IM', 'Asian Ebony Mixed Girl Gets It In The Ass', 'https://www.eporner.com/video-uabpvUOA9IM/asian-ebony-mixed-girl-gets-it-in-the-ass/', 'https://image.mux.com/YZVEE32GB02ElxZ8JvAOJW2eHtz4hrLolfPDL549Ot2Y/thumbnail.jpg', 9308, 48, 2, '12min', '720p', 'Johnny_Spade123', '[\"Teen\",\"Amateur\",\"Anal\",\"Cumshot\",\"Hardcore\",\"Big Dick\",\"Blowjob\",\"Asian\",\"Homemade\",\"POV\",\"Brunette\",\"Interracial\",\"Small Tits\",\"Webcam\",\"Petite\"]', '[]', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'dUH01jhPghB5bv7V2FSDZNEFAMxyQUelGwOUzWrPI602Y', 'YZVEE32GB02ElxZ8JvAOJW2eHtz4hrLolfPDL549Ot2Y', 741, 'ready', '16:9', 'HD'),
('ji81L3Cz84W8zyTbsfio', 'FQSBInhe2vv', 'Kenya 17', 'https://www.eporner.com/video-FQSBInhe2vv/kenya-17/', 'https://image.mux.com/2T2InhwwEqnGb4zIYypvDAqF5SKHiJzO9XAW6Ou9X5s/thumbnail.jpg', 100760, 182, 32, '20min', '480p', 'ec_carter', '[\"Blowjob\",\"Ebony\",\"Homemade\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'VOzQ4Nsv7p4dWz916WTrB6VIKCN6pqux024EFv4UGOKo', '2T2InhwwEqnGb4zIYypvDAqF5SKHiJzO9XAW6Ou9X5s', 1209, 'ready', '1:1', 'SD'),
('JxbBMa4N4Uyu6Uz9qv2g', 'ekyIn38OAUu', 'Look At That Ass Shake While I Fuck @bettycockup From Behind', 'https://www.eporner.com/video-ekyIn38OAUu/look-at-that-ass-shake-while-i-fuck-bettycockup-from-behind/', 'https://image.mux.com/iAIe62FzWl7uV3toa02N3ZED006JubgggZAsfq012N028xg/thumbnail.jpg', 35981, 135, 17, '9min', '480p', 'vichh', '[\"Big Dick\",\"Blowjob\",\"Brunette\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'tS39M3xj3ldlJmFOE81sbtgw2KVhMlSirAlprCQJPAE', 'iAIe62FzWl7uV3toa02N3ZED006JubgggZAsfq012N028xg', 514, 'ready', '427:240', 'SD'),
('k9BCuLtiDojBcIF2vTjC', 'Gqi0rO7Hvrh', 'Cameraman Fucks Indian Pornstar Harder', 'https://www.eporner.com/video-Gqi0rO7Hvrh/cameraman-fucks-indian-pornstar-harder/', 'https://image.mux.com/JDrydQdIosVij63w01XLD2DwxiD1W5CK3HqZVpqJHsHs/thumbnail.jpg', 1049401, 2271, 318, '20min', '720p', 'bivesab910', '[\"Teen\",\"Amateur\",\"Cumshot\",\"Blowjob\",\"Asian\",\"Homemade\",\"Big Tits\",\"POV\",\"Indian\",\"Pornstar\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'UGEDhQZRHVRdQYbxp3aIFL8MtOChQumDQy1SV9qZh00U', 'JDrydQdIosVij63w01XLD2DwxiD1W5CK3HqZVpqJHsHs', 1203, 'ready', '16:9', 'HD'),
('kbq5g6d6NpGid70dEzay', 'FSCNdBis8zI', 'Sneaky Russian', 'https://www.eporner.com/video-FSCNdBis8zI/sneaky-russian/', 'https://image.mux.com/7D9b01dQTxtD602bbKFCYVhUcMJaCzdF47iBBvOSPxeiw/thumbnail.jpg', 18360, 46, 6, '14min', '1080p', 'os4ma', '[\"Amateur\",\"Blowjob\",\"Ebony\",\"Homemade\",\"Brunette\",\"HD Porn 1080p\",\"Interracial\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '1GNuc8vOj5sjqKhP92UzVf004r300pIvTuTWTxi02b8jY00', '7D9b01dQTxtD602bbKFCYVhUcMJaCzdF47iBBvOSPxeiw', 860, 'ready', '427:240', 'SD'),
('KMXkAZFzl9CNHX5EaI0B', '6PHjEaawGRG', 'Mibestmilk', 'https://www.eporner.com/video-6PHjEaawGRG/mibestmilk/', 'https://image.mux.com/1gqjo5Eve1sgx2yu011TKKxJ79sPfwJsIL6jCkANZUjg/thumbnail.jpg', 19790, 60, 8, '57min', '480p', 'gatsby44', '[\"Big Dick\",\"Blowjob\",\"Threesome\",\"Ebony\",\"Homemade\",\"Group Sex\",\"POV\",\"Big Ass\",\"Interracial\",\"Webcam\",\"For Women\"]', '[]', '[]', '[]', '[\"user_3HYcAtUTHES6kZY3mVG6ymLk7Zv\"]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'imQSHx98dgTN33461thIB402g8vCtvDftsFd8CFpsJDY', '1gqjo5Eve1sgx2yu011TKKxJ79sPfwJsIL6jCkANZUjg', 3403, 'ready', '427:240', 'SD'),
('l241wioULJ19TWU4UXOH', 'crJnKUTEtFj', 'EBONEY LESBIANS', 'https://www.eporner.com/video-crJnKUTEtFj/eboney-lesbians/', 'https://image.mux.com/ACi4F6cKa72RqeXkm23N6RKMJ21qW1uWzK2rXgzypio/thumbnail.jpg', 10954, 24, 2, '32min', '720p', 'ec_carter', '[\"Amateur\",\"Lesbian\",\"Ebony\",\"Big Tits\",\"Toys\",\"Big Ass\",\"Webcam\",\"For Women\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'IaPABgnZQGtU7011m7y4fPuMKSS5rtmLOrGyFb3WZElI', 'ACi4F6cKa72RqeXkm23N6RKMJ21qW1uWzK2rXgzypio', 1944, 'ready', '427:240', 'SD'),
('Lmri1ih0R33wh5YIwSq8', '62wlhVrwC3A', 'African Porn Tanzanian Porn', 'https://www.eporner.com/video-62wlhVrwC3A/african-porn-tanzanian-porn/', 'https://image.mux.com/kvqZSN00qyywU027qgpDsh100f4ipTY9bNYpIzPlluu6MI/thumbnail.jpg', 27433, 96, 8, '5min', '720p', 'Youngvance', '[\"Ebony\",\"Homemade\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'PEWaN2QAHyuQ3qlkOHNd5F9q78v1oqrvc200TAaCDkhc', 'kvqZSN00qyywU027qgpDsh100f4ipTY9bNYpIzPlluu6MI', 297, 'ready', '16:9', 'HD'),
('LPPBFx15rbFH3vByr1ka', 'h8XyAKOl1aV', 'Lady_may2238950460', 'https://www.eporner.com/video-h8XyAKOl1aV/lady-may2238950460/', 'https://image.mux.com/NN9bMM8a3tNdFUt6JtFf3HTJ1VKd8HnwYLcn8WTXR0100/thumbnail.jpg', 11147, 21, 3, '57min', '720p', 'Unknown', '[\"Anal\",\"Big Dick\",\"Homemade\",\"Outdoor\"]', '[]', '[]', '[]', '[]', '[\"KG6i0Xii966xtu74wUTo\"]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'BIVrolsyFx00rTkxdN3Z01cBqcQ1gO7w3tASbWn3Y87Ew', 'NN9bMM8a3tNdFUt6JtFf3HTJ1VKd8HnwYLcn8WTXR0100', 3428, 'ready', '3:4', 'SD'),
('LU8T5APXcZP4jzwP3Yh4', '0iO3URvf7gZ', 'Kenyan BIG ASS EBONY DICKED DOWN DOGGYSTYLE', 'https://www.eporner.com/video-0iO3URvf7gZ/kenyan-big-ass-ebony-dicked-down-doggystyle/', 'https://image.mux.com/SSsxyMn47zNH6taABso19lbVgZeScdzcIzjK8j7f6xg/thumbnail.jpg', 3211, 9, 2, '7min', '720p', 'ec_carter', '[\"Ebony\",\"Brunette\",\"Interracial\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'IN8DgfFF4km2wmsp1J007q02E4NU8Gd1BH01c00FPsgiJQA', 'SSsxyMn47zNH6taABso19lbVgZeScdzcIzjK8j7f6xg', 419, 'ready', '16:9', 'HD'),
('m8YLDK5VYeq0wQhwWBlu', 'ecIgvo2HJ6s', 'Phat Ass South African MILF Shaking That Ass', 'https://www.eporner.com/video-ecIgvo2HJ6s/phat-ass-south-african-milf-shaking-that-ass/', 'https://image.mux.com/Vti4Wt0200RANkKgYPNJ01PfINyItRL1orjPpA9NFzXfUw/thumbnail.jpg', 13352, 38, 5, '3min', '480p', 'myral89', '[\"Amateur\",\"Anal\",\"Ebony\",\"Homemade\",\"Webcam\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'SgXDFgOMXZKBnzjBS3CESFTwIdVqpcFcLIxH00ZSCkJg', 'Vti4Wt0200RANkKgYPNJ01PfINyItRL1orjPpA9NFzXfUw', 181, 'ready', '4:3', 'SD'),
('mfeScDyeoOn5LzHMmQEZ', 'dB7G1h2n97R', 'Kenyan Swahili Couples Leaked Sextape. She Didn\'t Wanted Morning Be Recorded By She Gave In Finally For Strokes', 'https://www.eporner.com/video-dB7G1h2n97R/kenyan-swahili-couples-leaked-sextape-she-didn-t-wanted-morning-be-recorded-by-she-gave-in-finally-for-strokes/', 'https://image.mux.com/jECfGNZK7Ygl34ZdMuA802ONHgPD6neIMQB8DcWdTttA/thumbnail.jpg', 80863, 177, 23, '72min', '480p', 'Kenyaleaks254', '[\"Ebony\",\"Homemade\",\"Mature\",\"Brunette\",\"Big Ass\",\"MILF\",\"Latina\",\"Vintage\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'JdysMtj3ShXH1hy01UdHnAUxAVMZKB00SWCvhAN2CP7LY', 'jECfGNZK7Ygl34ZdMuA802ONHgPD6neIMQB8DcWdTttA', 4303, 'ready', '4:3', 'SD'),
('MfmoJZOQ4PlUoP8UhMIu', 'H5UF6hfU1eS', 'Skinny Kenyan Taking White Tourist Dick - Kenya Sweetz', 'https://www.eporner.com/video-H5UF6hfU1eS/skinny-kenyan-taking-white-tourist-dick/', 'https://image.mux.com/G57quUMJkplVoIq2eFt1qlf00026DcxSvDo1I01WsTUZ01o/thumbnail.jpg', 26186, 44, 7, '16min', '480p', 'lecoc18', '[\"Amateur\",\"Cumshot\",\"Blowjob\",\"Ebony\",\"Homemade\",\"Interracial\",\"Small Tits\",\"For Women\",\"Pornstar\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'haOORv24Ke0102IrSOA2HjbIYAiiILAILass7kbmJNKBQ', 'G57quUMJkplVoIq2eFt1qlf00026DcxSvDo1I01WsTUZ01o', 940, 'ready', '427:240', 'SD'),
('mi3QRsRp79RIyjY2EyDt', 'GXW9NyFFR20', 'Blackthickpussy_ WITH FRIENDSblackthickpussy_ WITH FRIENDS', 'https://www.eporner.com/video-GXW9NyFFR20/blackthickpussy-with-friendsblackthickpussy-with-friends/', 'https://image.mux.com/fyWc2rZXrD86FYesL02K1AXYj7Aln8t8IyJ701R1a2z01I/thumbnail.jpg', 21360, 52, 11, '19min', '720p', 'Princejames3000', '[\"Amateur\",\"Anal\",\"Lesbian\",\"Ebony\",\"Homemade\",\"Group Sex\",\"Toys\",\"Big Ass\",\"Webcam\",\"For Women\"]', '[]', '[]', '[]', '[]', '[\"gHcPoUPcELDs4Qb1SF51\"]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'NnQqwkqPsLVwp01tTx6XnE8sntxD00NWWvQ2b4oIdCzIU', 'fyWc2rZXrD86FYesL02K1AXYj7Aln8t8IyJ701R1a2z01I', 1149, 'ready', '16:9', 'HD'),
('mqxnTz16rsOQZI1aOFQ1', 'CBlB5qiAeZy', 'Valmondx1 Hardcore 40222', 'https://www.eporner.com/video-CBlB5qiAeZy/valmondx1-hardcore-40222/', 'https://image.mux.com/0002GYjqn02umZ00vl2KKLEQ4KrV4ZiWpM8Fbo00eT5FiLUU/thumbnail.jpg', 126018, 366, 64, '17min', '480p', 'rippinitup', '[\"Hardcore\",\"Threesome\",\"Ebony\",\"Homemade\",\"Group Sex\",\"Brunette\",\"Interracial\",\"HQ Porn\"]', '[]', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '[\"eXF9XOfkozyy9aXbeRap\"]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'B00bADzBrd26ZijIo6NRZmppHuQUW2eSJyZ2dnlyCdLk', '0002GYjqn02umZ00vl2KKLEQ4KrV4ZiWpM8Fbo00eT5FiLUU', 995, 'ready', '427:240', 'SD'),
('mz40vzvI32g1E3q6iTwz', 'vH9TfYZ04cB', 'Baltasar Ebang Scène 87', 'https://www.eporner.com/video-vH9TfYZ04cB/baltasar-ebang-scene-87/', 'https://image.mux.com/cWJhnMql1SihGbzXLJX01MtXeHT2kmQ4bMO1Sna02pZrM/thumbnail.jpg', 171106, 362, 98, '7min', '720p', 'POMPI', '[\"Amateur\",\"Hardcore\",\"Lesbian\",\"Big Dick\",\"Homemade\",\"Big Ass\",\"Fisting\",\"HQ Porn\"]', '[]', '[]', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'A9RtjKpD00maSFtX1aNj53BSvLbECknVow364yTpMHt00', 'cWJhnMql1SihGbzXLJX01MtXeHT2kmQ4bMO1Sna02pZrM', 408, 'ready', '16:9', 'HD'),
('NA4ItMDuw0JfM54yvFxi', 'Sv9FhAjmrNb', 'My Step Sister Calls Me Daddy When I’m In I', 'https://www.eporner.com/video-Sv9FhAjmrNb/my-step-sister-calls-me-daddy-when-i-m-in-i/', 'https://image.mux.com/5r02008029GvBDbVI7nc83FTTRnXt95jtb7vxcyPhxsHKE/thumbnail.jpg', 16573, 45, 1, '10min', '720p', 'ec_carter', '[\"Amateur\",\"Ebony\",\"Blonde\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'gRvauSd6Gj2TuQn3t025Xy01c2TWFlwcgrQjxoD00bgec4', '5r02008029GvBDbVI7nc83FTTRnXt95jtb7vxcyPhxsHKE', 579, 'ready', '16:9', 'HD'),
('nfRITHiAjCwGE888tci3', 'RsnWj33dGui', 'African Fucked By White Guy', 'https://www.eporner.com/video-RsnWj33dGui/african-fucked-by-white-guy/', 'https://image.mux.com/U2h35ZqGUgPNLmIoQ78SS02iXNZOkgIPcuqp01yG4tYBw/thumbnail.jpg', 19030, 64, 2, '48min', '1080p', 'Johnny_Spade123', '[\"Amateur\",\"Cumshot\",\"Hardcore\",\"Blowjob\",\"Ebony\",\"Homemade\",\"HD Porn 1080p\",\"Interracial\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '02VnD9Unn00P02vXoBLb02PD8Z7WS8EcqWPCUDENByDiHWw', 'U2h35ZqGUgPNLmIoQ78SS02iXNZOkgIPcuqp01yG4tYBw', 2885, 'ready', '427:240', 'SD'),
('nkyWtGm2fgCaun1nxEHw', 'U9vIxuT2ZTa', 'T7', 'https://www.eporner.com/video-U9vIxuT2ZTa/t7/', 'https://image.mux.com/SKuJNRaYPCqhzo2kxl2tWB00Q1iJyoCjW802jRrTtTKek/thumbnail.jpg', 2313, 1, 0, '3min', '360p', 'ec_carter', '[\"Ebony\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'BHWmiV3lCcwJrC1Fs8qwXI01kR3Iq2l40101UTxfQaggas', 'SKuJNRaYPCqhzo2kxl2tWB00Q1iJyoCjW802jRrTtTKek', 282, 'ready', '16:9', 'SD'),
('NvZSDMMAPBBhKblF6uXa', 'VkIPr29Fou2', 'AFRICAN TEEN 7', 'https://www.eporner.com/video-VkIPr29Fou2/african-teen-7/', 'https://image.mux.com/cncAaQUST5kTgtSAnRrwKwjI3F5whVVJX2tCJdU3oFo/thumbnail.jpg', 21607, 61, 11, '63min', '720p', 'Dre1215', '[\"Teen\",\"Amateur\",\"Cumshot\",\"Big Dick\",\"Blowjob\",\"Ebony\",\"Brunette\",\"Creampie\",\"Interracial\",\"Fetish\",\"Petite\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'MiyfR01kFLeD00v4idpX32PyqZ01P00D5zUAo3jzQy85mQY', 'cncAaQUST5kTgtSAnRrwKwjI3F5whVVJX2tCJdU3oFo', 2163, 'ready', '16:9', 'HD'),
('O4L2fDaNXCtRsPNpAwES', 'ZWsK3eKhUZO', 'Slim Petite Getting Fucked In A Live Kenyan Porn Show At Club Liddos', 'https://www.eporner.com/video-ZWsK3eKhUZO/slim-petite-getting-fucked-in-a-live-kenyan-porn-show-at-club-liddos/', 'https://image.mux.com/3Py2zu4S18jEdznAFqX4KeBNnG0102D77uobzvfJ7KIyc/thumbnail.jpg', 7435, 12, 1, '7min', '1080p', 'Kenyaleaks254', '[\"Teen\",\"Big Dick\",\"Mature\",\"Big Tits\",\"Petite\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'KWtHU02zCAc5iraWMcYoaawO01ZHdo3ITFILIYir1hrH8', '3Py2zu4S18jEdznAFqX4KeBNnG0102D77uobzvfJ7KIyc', 414, 'ready', '76:135', 'HD'),
('OegtcPrb4HEwP7KWRW63', 'EJwJWfhf3uP', 'Kenyan Lady Fucked In The Bush By Boyfriend', 'https://www.eporner.com/video-EJwJWfhf3uP/kenyan-lady-fucked-in-the-bush-by-boyfriend/', 'https://image.mux.com/x9rR602rKLSAjlrE01iE4NSBdcSLuTqU00ixLsrVunpBdM/thumbnail.jpg', 8194, 9, 4, '5min', '480p', 'Pilatit', '[\"Amateur\",\"Blowjob\",\"Homemade\",\"Public\",\"Outdoor\",\"Big Tits\",\"Brunette\",\"Squirt\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'qmQbciep02VLf6CBwvGLzkbMinsW5PweeEpC1HNIxRHo', 'x9rR602rKLSAjlrE01iE4NSBdcSLuTqU00ixLsrVunpBdM', 317, 'ready', '427:240', 'SD'),
('OUyjDjQ8eT0y50wEQUMZ', 'BButqcq5RYf', 'Watch-Big-Ebony---Doggy,-Blowjob,-Cowgirl-Porn---SpankBang.mp4', 'https://www.eporner.com/video-BButqcq5RYf/watch-big-ebony-doggy-blowjob-cowgirl-porn-spankbang-mp4/', 'https://image.mux.com/XVSLHUwhahYZFmKvwvaXJ6jqTVUwZhiOQ99U6R3zGE4/thumbnail.jpg', 21762, 41, 3, '19min', '480p', 'Porn254', '[\"Blowjob\",\"Homemade\",\"Creampie\",\"MILF\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'FfNg02nsDnM8IyWRmF2jbsQ401klQm01j1t2bXFohh8j7c', 'XVSLHUwhahYZFmKvwvaXJ6jqTVUwZhiOQ99U6R3zGE4', 1123, 'ready', '71:40', 'SD'),
('P2BYD4rguh13likqQ7r4', 'l4BOzVK3dM7', 'FUCKING A KENYAN ESCORT', 'https://www.eporner.com/video-l4BOzVK3dM7/fucking-a-kenyan-escort/', 'https://image.mux.com/02DZ2Ta5LYcsS3Rx2BnBFbSrWcp7kpCFHNy5JhPHulbQ/thumbnail.jpg', 48701, 88, 12, '4min', '480p', 'PRIDEAFRICAN930', '[\"Amateur\",\"Big Dick\",\"Homemade\",\"Big Tits\",\"Big Ass\",\"Creampie\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '00HISe81orZu7gXLpLJ5nmdyjrKTXlKVnIlqo01mwfLUU', '02DZ2Ta5LYcsS3Rx2BnBFbSrWcp7kpCFHNy5JhPHulbQ', 253, 'ready', '427:240', 'SD'),
('pg2tmEuRowNCbD9iEjMr', 'az7Ky5TBeM1', 'Plus Size Kenyan Woman Fucked By Neighbour', 'https://www.eporner.com/video-az7Ky5TBeM1/plus-size-kenyan-woman-fucked-by-neighbour/', 'https://image.mux.com/zP00i5br972cnOg4go34SW8jr6HoTo8zOHNMH8pF3rCQ/thumbnail.jpg', 25321, 53, 17, '13min', '1080p', 'Gholic67', '[\"Cumshot\",\"Homemade\",\"Mature\",\"Big Tits\",\"Big Ass\",\"BBW\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'R5oakmOBxKC6uYbYF5FFl3ooJZGGK00twAw1X6kpNNA8', 'zP00i5br972cnOg4go34SW8jr6HoTo8zOHNMH8pF3rCQ', NULL, 'preparing', NULL, NULL),
('PQel6LFnzW8aJoUc35tf', 'GJyXWLDIU1H', 'Chicken Sue Nailed Down', 'https://www.eporner.com/video-GJyXWLDIU1H/chicken-sue-nailed-down/', 'https://image.mux.com/Iavpgx9bZGVp2a01afe100eTr8iS001KFo1JOBj7utnUTY/thumbnail.jpg', 6086, 12, 1, '5min', '720p', 'Gholic67', '[\"Big Dick\",\"Ebony\",\"Hotel\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'abJsCGrIHzJ9mlzw00CNisSXJoEr1do75RglNF1uPvm4', 'Iavpgx9bZGVp2a01afe100eTr8iS001KFo1JOBj7utnUTY', 278, 'ready', '20:9', 'HD'),
('q2tso1kI8V0PBM3o0VQS', 'hqoaTRQjF3E', 'MDX__I_LET_THE_GUEST_FUCK_ME_WITH_HIS_BIG_BLACK_COCK.HOMEMADE', 'https://www.eporner.com/video-hqoaTRQjF3E/mdx-i-let-the-guest-fuck-me-with-his-big-black-cock-homemade/', 'https://image.mux.com/1LadSbe52u8Etycc7B8FHXOL9mVfSPCdgc3OX171uK8/thumbnail.jpg', 11316, 19, 4, '12min', '360p', 'ec_carter', '[\"Amateur\",\"Anal\",\"Hardcore\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '56dRavYGxmAo700vVO02mWlVOMZi01zAviv13wld4WGx00M', '1LadSbe52u8Etycc7B8FHXOL9mVfSPCdgc3OX171uK8', 740, 'ready', '16:9', 'SD'),
('Q9yLUgm09lHZt0mMdFdV', 'y3WLoJvUf4k', 'Sextape De Balthazar Part 4 - Amai Rosetti', 'https://www.eporner.com/video-y3WLoJvUf4k/sextape-de-balthazar-part-4/', 'https://image.mux.com/5V3Q3POCKXqPSkbjqS5LseDukkPdp2n5YNGh01VOcET00/thumbnail.jpg', 1945187, 5851, 1496, '10min', '1080p', 'anascko', '[\"Teen\",\"Amateur\",\"Big Dick\",\"Ebony\",\"Homemade\",\"Redhead\",\"HD Porn 1080p\",\"Interracial\",\"Webcam\",\"Pornstar\",\"HD Sex\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'VrDi7E2AbH901b6uLA5w8OI1UWZERjkcby1ooc5wQ02u00', '5V3Q3POCKXqPSkbjqS5LseDukkPdp2n5YNGh01VOcET00', 593, 'ready', '76:135', 'HD'),
('qT2n1t3Orkl1vR6X11p2', 'KNYMSSRIGKY', 'Pure Black Ass Of This Kenyan Babe Is Just What The Guy Needs', 'https://www.eporner.com/video-KNYMSSRIGKY/pure-black-ass-of-this-kenyan-babe-is-just-what-the-guy-needs/', 'https://image.mux.com/madNIEuMc2NHoGVmNhJAcdg00UbJwvKSLgiKPSM02VVOs/thumbnail.jpg', 13342, 34, 0, '8min', '480p', 'ec_carter', '[\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '3MlY5T2hrPGmngmF02lekoBJYuhEAnZTESIykFzebwkc', 'madNIEuMc2NHoGVmNhJAcdg00UbJwvKSLgiKPSM02VVOs', 484, 'ready', '427:240', 'SD'),
('r94DFdj9X1dkZv48djHA', '10p4eYVjVPh', '?D3TD???????S4NT?', 'https://www.eporner.com/video-10p4eYVjVPh/d3td-s4nt/', 'https://image.mux.com/sEo00wPeWLDiGuVy00wHrr3JHR4dr00ZqcY8equiBa5iWU/thumbnail.jpg', 91137, 170, 29, '21min', '1080p', 'D3L3T3DS4INT', '[\"Cumshot\",\"Hardcore\",\"Ebony\",\"Redhead\",\"HD Porn 1080p\",\"Big Ass\",\"BBW\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '7k1a01IU401ZkBzkUk7yO00P242hCVNWzeODX6SfR2jHe4', 'sEo00wPeWLDiGuVy00wHrr3JHR4dr00ZqcY8equiBa5iWU', 1238, 'ready', '16:9', 'HD'),
('SH5NeKbcagVP0UTgbdr1', 'STVNOfYqikn', '10-01-26', 'https://www.eporner.com/video-STVNOfYqikn/10-01-26/', 'https://image.mux.com/KsK1X78XKotEoo2FHN3eszNf7Kjrg1yj00kkNlcyQeFM/thumbnail.jpg', 11782, 28, 0, '6min', '720p', 'ec_carter', '[\"Ebony\",\"Outdoor\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'xQhkJTc9ysvHa3HZ9uaUUV1hZzrRbtNbObdRfckT9IM', 'KsK1X78XKotEoo2FHN3eszNf7Kjrg1yj00kkNlcyQeFM', 381, 'ready', '16:9', 'HD'),
('t1if3pRZgzdSrH6Tg49g', '6h4PYQHgBWH', 'Kenyan Married Lady Got Fucked For Money By Brian', 'https://www.eporner.com/video-6h4PYQHgBWH/kenyan-married-lady-got-fucked-for-money-by-brian/', 'https://image.mux.com/rtYgjTBjNufb1uphI4NIP00QNZ7aJi2dwkDt02HGSp1vg/thumbnail.jpg', 105860, 159, 32, '7min', '360p', 'Kenyaleaks254', '[\"Ebony\",\"HQ Porn\"]', '[\"Kenyan Queen\"]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'nvPkh202RcWxWjAuDbj3KD7N8q5pPXdCuniHHwoqQmI4', 'rtYgjTBjNufb1uphI4NIP00QNZ7aJi2dwkDt02HGSp1vg', 410, 'ready', '5:9', 'SD'),
('TxtmMabFBAfd5TG6zkdA', 'b09Tbgy8n8r', 'Kenyan Chick Mercy And Her Boyfriend', 'https://www.eporner.com/video-b09Tbgy8n8r/kenyan-chick-mercy-and-her-boyfriend/', 'https://image.mux.com/7UShFu8002sdeZSMbcPBNvEsPhIVpZbJC4OrOBYivZtw/thumbnail.jpg', 12695, 28, 2, '6min', '360p', 'Gholic67', '[\"Homemade\",\"Handjob\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'a500yhdUgdcO84Ovy3r4I8bcvfayy02DMZMAFxSbMVDvw', '7UShFu8002sdeZSMbcPBNvEsPhIVpZbJC4OrOBYivZtw', 368, 'ready', '107:60', 'SD'),
('U4cODiUoI4lrEdrLU3IE', 'ilO0HIzpQEv', 'Kenyan Kikuyu Lady Got Fucked', 'https://www.eporner.com/video-ilO0HIzpQEv/kenyan-kikuyu-lady-got-fucked/', 'https://image.mux.com/ECPDxzJVhTrnQEUn61yvf3ZePlm74UmjqMXWDP1uND00/thumbnail.jpg', 105341, 146, 33, '7min', '480p', 'Kenyaleaks254', '[\"Amateur\",\"Homemade\",\"Mature\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'sOtjuG4UMn3QNhQbCNflRwToZvgMLAefL00IXQZ1KkOM', 'ECPDxzJVhTrnQEUn61yvf3ZePlm74UmjqMXWDP1uND00', 410, 'ready', '67:120', 'SD'),
('U7Pn1cC5VoROcC32SpFT', 'su7Bsd6PZRP', 'Dancing Sex Party- Mitchell, Candies, Babyshanty, Sammmynoe, Coocoo', 'https://www.eporner.com/video-su7Bsd6PZRP/dancing-sex-party-mitchell-candies-babyshanty-sammmynoe-coocoo/', 'https://image.mux.com/IIciaTHVC01600XP63001BjljNzKQWUOo5tuFobuP01S00HU/thumbnail.jpg', 857, 2, 0, '15min', '480p', 'Mimiwewe71', '[\"Ebony\",\"Homemade\",\"Group Sex\",\"Big Ass\",\"Fetish\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'j00wxF01BzBlKOdxgjBx02aHT1gRuG7xuFkmWn01fdeq2Dw', 'IIciaTHVC01600XP63001BjljNzKQWUOo5tuFobuP01S00HU', 923, 'ready', '3:4', 'SD'),
('UNGjk5wFLA49StzU1mzM', 'asoQUSzv7NH', 'Maju Fagundes', 'https://www.eporner.com/video-asoQUSzv7NH/maju-fagundes/', NULL, 210668, 488, 40, '8min', '2160p(4K)', 'Karenchikxxx', '[\"Amateur\",\"Homemade\",\"Big Tits\",\"Brunette\",\"Latina\",\"Webcam\",\"Pornstar\",\"4K Ultra HD\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', NULL, NULL, NULL, 'preparing', NULL, NULL),
('uRPryxTsKYqCkQMFhAUz', 'RYw9WEOL1K8', 'Big Ass And Tits Ebony Threesome Licking Show', 'https://www.eporner.com/video-RYw9WEOL1K8/big-ass-and-tits-ebony-threesome-licking-show/', 'https://image.mux.com/JMP1A02ETv9ZtOhAS5646yfJJuP02oTVXDEBRk01eA4Rbk/thumbnail.jpg', 4021, 12, 1, '17min', '1080p', 'GirlBoogieeeee', '[\"Teen\",\"Amateur\",\"Lesbian\",\"Threesome\",\"Ebony\",\"Homemade\",\"Fat\",\"Big Tits\",\"Toys\",\"Big Ass\",\"Webcam\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'bxtgFpnMcFm1he2swOAZs2gRSSofh6ByH3Jdr9v5uLA', 'JMP1A02ETv9ZtOhAS5646yfJJuP02oTVXDEBRk01eA4Rbk', 999, 'ready', '16:9', 'HD'),
('UyTpZXhHKMfCJ25S22w2', 'h2dycHPiFeO', 'BAIKOKO CLUB FUCKING', 'https://www.eporner.com/video-h2dycHPiFeO/baikoko-club-fucking/', 'https://image.mux.com/qSNqIRr02uxgVyVwnNzNOGgvPZwoHwi9CaVDI00L00w001w/thumbnail.jpg', 115278, 290, 37, '2min', '1080p', 'lincolnhdvideos', '[\"Big Dick\",\"Public\",\"Big Ass\",\"Uncategorized\",\"HQ Porn\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'JqOr011IQQ02bYmVFOd34g01NzKONn6lOXpZyZmxoRijs4', 'qSNqIRr02uxgVyVwnNzNOGgvPZwoHwi9CaVDI00L00w001w', 128, 'ready', '16:9', 'HD'),
('vgjsAsjoFmbNAcbEDWFU', '8lD9zD9OzeB', 'Pudding Pott Real Sweaty', 'https://www.eporner.com/video-8lD9zD9OzeB/pudding-pott-real-sweaty/', 'https://image.mux.com/iY2IkCZci8RD8aQVXfDsFABnpQpGz01oElHCx7BtoiFg/thumbnail.jpg', 94413, 193, 29, '22min', '1080p', 'HornyD98', '[\"Big Dick\",\"Ebony\",\"Homemade\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'GHpqRHQmG1SejlnyVwjpg7JPF02VRjQzoDOEgC64cdFw', 'iY2IkCZci8RD8aQVXfDsFABnpQpGz01oElHCx7BtoiFg', 1339, 'ready', '76:135', 'HD');
INSERT INTO `videos` (`id`, `video_id`, `title`, `source_url`, `thumbnail`, `views`, `likes`, `dislikes`, `duration`, `video_quality`, `uploader`, `categories`, `pornstars`, `tags`, `user_likes`, `user_dislikes`, `comments`, `created_at`, `updated_at`, `mux_asset_id`, `mux_playback_id`, `mux_duration`, `mux_status`, `mux_aspect_ratio`, `mux_resolution`) VALUES
('WIwRRRafx1wQ0iQpeFha', 'TNVDB74RWAH', 'Miahgorgeous_SQUIRT 2025-03-03_.mp4', 'https://www.eporner.com/video-TNVDB74RWAH/miahgorgeous-squirt-2025-03-03-mp4/', 'https://image.mux.com/ywx8i01rEaLNkNkycVjFt8sTPuzvI6XHZ1dvkT7UYziQ/thumbnail.jpg', 3532, 10, 2, '16min', '480p', 'Princejames3000', '[\"Teen\",\"Lesbian\",\"Homemade\",\"Toys\",\"Brunette\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'ri5qZpWJ3fhw8gGgD01epZe7rZOLNfiLR99wM7TmQnCQ', 'ywx8i01rEaLNkNkycVjFt8sTPuzvI6XHZ1dvkT7UYziQ', 912, 'ready', '16:9', 'HD'),
('WLMN4FucTHlfi5Ll8fE9', '0KeW7QG8FpR', 'Another Kenyan Petite, She Loves Big Black Mambas', 'https://www.eporner.com/video-0KeW7QG8FpR/another-kenyan-petite-she-loves-big-black-mambas/', 'https://image.mux.com/VrCYx6BPoMckuRyp9IZVqUrwTEOxSw7FYXbWaAwLVPQ/thumbnail.jpg', 43389, 49, 8, '16min', '720p', 'Kenyaleaks254', '[\"Teen\",\"Big Dick\",\"Ebony\",\"Homemade\",\"Mature\",\"Big Tits\",\"Petite\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'cZEcrXPxuv4PjqRr4cUIDTvYNgANmYokUNsJ6QpixQM', 'VrCYx6BPoMckuRyp9IZVqUrwTEOxSw7FYXbWaAwLVPQ', 987, 'ready', '203:360', 'SD'),
('XmndqV1JK4KUADHJZwnW', 'WCy8kRVuM26', 'South African Couples Fucking Outdoors | Ntwana E Ja Nnywana Naheng', 'https://www.eporner.com/video-WCy8kRVuM26/south-african-couples-fucking-outdoors-ntwana-e-ja-nnywana-naheng/', 'https://image.mux.com/x028510102oVUJyJwtAd2Q8FwUdp3nHGuWwrJIXraif8cA/thumbnail.jpg', 36173, 66, 7, '7min', '720p60fps', 'Xxxbadxxx', '[\"Amateur\",\"Ebony\",\"Homemade\",\"Public\",\"Outdoor\",\"Big Tits\",\"Big Ass\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'EUmCd951MXWQDUqGVaKaeywmDOGvm11FvHwOEK02Fk9Y', 'x028510102oVUJyJwtAd2Q8FwUdp3nHGuWwrJIXraif8cA', 420, 'ready', '53:90', 'SD'),
('XsWOG6Xge2LPK88G2HBI', 'OJjnjZmIs6o', 'Timide Baise', 'https://www.eporner.com/video-OJjnjZmIs6o/timide-baise/', 'https://image.mux.com/501gUDDsg6cD01Aa7UpNbLhnpkijJLIzsz5AJZRWHmUqA/thumbnail.jpg', 62894, 130, 17, '20min', '720p', 'kartenon', '[\"Big Dick\",\"Blowjob\",\"Ebony\",\"Handjob\",\"Brunette\",\"Big Ass\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'Ew6d7Nr02f5wSiUC1vaagT5yuFwnUCmw02e2CdHXIwaCM', '501gUDDsg6cD01Aa7UpNbLhnpkijJLIzsz5AJZRWHmUqA', 1222, 'ready', '16:9', 'HD'),
('Ykhb3Q6cJdr9avVTHbv4', 'P6ef6zaSIoC', 'Chow Your Kenyan Babe', 'https://www.eporner.com/video-P6ef6zaSIoC/chow-your-kenyan-babe/', 'https://image.mux.com/6KgE1eRY4KRLDPVeCcEYWQDEs5ZI7dGH56HRzzEzSE8/thumbnail.jpg', 4525, 13, 0, '6min', '360p', 'Gholic67', '[\"Homemade\",\"For Women\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '00Qwz00yQjLnYNb86QYnIZG9sE18vVMnlUIw2Dl61Kf24', '6KgE1eRY4KRLDPVeCcEYWQDEs5ZI7dGH56HRzzEzSE8', 373, 'ready', '107:60', 'SD'),
('ytIZRm0KHOSnyobheIrX', 'tmAGOPWUQxR', 'Another Hot Kenyan Banged', 'https://www.eporner.com/video-tmAGOPWUQxR/another-hot-kenyan-banged/', 'https://image.mux.com/RaSBF6gKe200YfDphC6QALlD00qoVXSNWp007016tqgr9pg/thumbnail.jpg', 17698, 40, 4, '13min', '720p', 'Gholic67', '[\"Amateur\",\"Ebony\",\"Homemade\",\"Brunette\",\"Webcam\",\"Petite\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'HjltvRxPSUI2DFWWxJKL801JRQ31x45r1QVQ1k01k47e00', 'RaSBF6gKe200YfDphC6QALlD00qoVXSNWp007016tqgr9pg', 780, 'ready', '3:4', 'SD'),
('yxYR1hdpBrjgbdSN72aj', 'Z0GohOf8mU9', 'Skinny Kenyan Maid Moaning Loudly', 'https://www.eporner.com/video-Z0GohOf8mU9/skinny-kenyan-maid-moaning-loudly/', 'https://image.mux.com/5yBfth3GyuYb9D3ptaMWJb2uhfzH9rwgJUMa4xfW4mE/thumbnail.jpg', 5163, 4, 0, '9min', '480p', 'lecoc18', '[\"Amateur\",\"Cumshot\",\"Hardcore\",\"Blowjob\",\"Ebony\",\"Homemade\",\"Brunette\",\"Interracial\",\"Small Tits\",\"Petite\",\"Uncategorized\"]', '[]', '[]', '[\"user_3ExCtfSr7WJj4b4aeHDShDF7Nkv\"]', '[]', '[\"qSPZKcE1iM2CI5FfcLKi\"]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'XUOxua3V00p00O22xTYP01KjEhOSdsiIUh4YFg00H1Kpzq00', '5yBfth3GyuYb9D3ptaMWJb2uhfzH9rwgJUMa4xfW4mE', 518, 'ready', '427:240', 'SD'),
('zk0CjZryhtWpOCZZuafI', '7ffAvhFwNur', 'Rough Fuck Gawslee On Ig', 'https://www.eporner.com/video-7ffAvhFwNur/rough-fuck-gawslee-on-ig/', 'https://image.mux.com/0202fzfsQy01JEVrlie96iBe3TxifpFzY701pIlqNnOkc4o/thumbnail.jpg', 15175, 37, 3, '13min', '720p', 'ec_carter', '[\"Amateur\",\"Big Dick\",\"Blowjob\",\"Ebony\",\"Homemade\",\"Big Ass\",\"Pornstar\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', 'Vhj3EKGthMHSpcohBYlZ00dq7lNX01ff71yJjZLnzsKGs', '0202fzfsQy01JEVrlie96iBe3TxifpFzY701pIlqNnOkc4o', 782, 'ready', '16:9', 'HD'),
('ZSAEUpcFfkwSZPMo3hQi', 'peK5i53r755', 'Kenyan BBW Nailed', 'https://www.eporner.com/video-peK5i53r755/kenyan-bbw-nailed/', 'https://image.mux.com/RUIbARlzj02mWIJqRoEQuf02T4kPCC2AO007lzzmBV3nfI/thumbnail.jpg', 48658, 104, 17, '12min', '720p', 'Gholic67', '[\"Big Dick\",\"Homemade\",\"BBW\",\"Uncategorized\"]', '[]', '[]', '[]', '[]', '[]', '0000-00-00 00:00:00', '0000-00-00 00:00:00', '6LTIigAu01CX5XmRlMGKSyGUqOKf9ahZRhWa02AV5c6gY', 'RUIbARlzj02mWIJqRoEQuf02T4kPCC2AO007lzzmBV3nfI', 728, 'ready', '16:9', 'HD');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_comments_video_id` (`video_id`),
  ADD KEY `idx_comments_user_id` (`user_id`);

--
-- Indexes for table `playlists`
--
ALTER TABLE `playlists`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_playlists_user_id` (`user_id`);

--
-- Indexes for table `search_terms`
--
ALTER TABLE `search_terms`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_search_terms_count` (`count` DESC);

--
-- Indexes for table `support_tickets`
--
ALTER TABLE `support_tickets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_support_tickets_status` (`status`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_users_uid` (`uid`),
  ADD KEY `idx_users_username` (`username`);

--
-- Indexes for table `videos`
--
ALTER TABLE `videos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_videos_video_id` (`video_id`),
  ADD KEY `idx_videos_uploader` (`uploader`),
  ADD KEY `idx_videos_views` (`views` DESC),
  ADD KEY `idx_videos_likes` (`likes` DESC);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
