const express = require('express')
const movieController = require('../controllers/movie-controller')
const router = express.Router()

router.get('/movie',movieController.searchMovie)
router.get('/movie/popular',movieController.PopularMovies)

module.exports = router
