using MentalHealthApp.Application.DTOs;
using MentalHealthApp.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace MentalHealthApp.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CheckInsController : ControllerBase
    {
        private readonly ICheckInService _checkInService;

        public CheckInsController(ICheckInService checkInService)
        {
            _checkInService = checkInService;
        }

        // GET: api/CheckIns
        [HttpGet]
        public async Task<ActionResult<CheckInsResponseDto>> GetCheckIns(
            [FromQuery] int? userId = null,
            [FromQuery] DateTime? from = null,
            [FromQuery] DateTime? to = null,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10)
        {
            try
            {
                var result = await _checkInService.GetCheckInsAsync(userId, from, to, page, pageSize);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // GET: api/CheckIns/5
        [HttpGet("{id}")]
        public async Task<ActionResult<CheckInDto>> GetCheckIn(int id)
        {
            try
            {
                var checkIn = await _checkInService.GetCheckInByIdAsync(id);
                if (checkIn == null)
                {
                    return NotFound();
                }
                return checkIn;
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // POST: api/CheckIns
        [HttpPost]
        public async Task<ActionResult<CheckInDto>> PostCheckIn(CheckInDto checkInDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var createdCheckIn = await _checkInService.CreateCheckInAsync(checkInDto);
                return CreatedAtAction("GetCheckIn", new { id = createdCheckIn.Id }, createdCheckIn);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // PUT: api/CheckIns/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCheckIn(int id, CheckInDto checkInDto)
        {
            if (id != checkInDto.Id)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                await _checkInService.UpdateCheckInAsync(id, checkInDto);
                return NoContent();
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        // DELETE: api/CheckIns/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCheckIn(int id)
        {
            try
            {
                await _checkInService.DeleteCheckInAsync(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}