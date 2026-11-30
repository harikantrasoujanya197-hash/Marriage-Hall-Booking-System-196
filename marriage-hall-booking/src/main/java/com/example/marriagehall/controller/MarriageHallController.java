package com.example.marriagehall.controller;
import com.example.marriagehall.dto.HallBookingDTO; import com.example.marriagehall.service.MarriageHallService;
import jakarta.validation.Valid; import org.springframework.format.annotation.DateTimeFormat; import org.springframework.http.HttpStatus; import org.springframework.web.bind.annotation.*;
import java.time.LocalDate; import java.util.List;
@RestController @RequestMapping("/api/v1/hall-bookings")
public class MarriageHallController {
 private final MarriageHallService service; public MarriageHallController(MarriageHallService service){this.service=service;}
 @PostMapping public org.springframework.http.ResponseEntity<HallBookingDTO> create(@Valid @RequestBody HallBookingDTO dto){return org.springframework.http.ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));}
 @GetMapping public List<HallBookingDTO> all(){return service.getAll();}
 @GetMapping("/{id}") public HallBookingDTO byId(@PathVariable Integer id){return service.getById(id);}
 @PutMapping("/{id}") public HallBookingDTO update(@PathVariable Integer id,@Valid @RequestBody HallBookingDTO dto){return service.update(id,dto);}
 @DeleteMapping("/{id}") public org.springframework.http.ResponseEntity<Void> delete(@PathVariable Integer id){service.delete(id);return org.springframework.http.ResponseEntity.noContent().build();}
 @GetMapping("/reports/dates") public List<HallBookingDTO> dates(@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate start,@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate end){return service.reportDates(start,end);}
 @GetMapping("/reports/capacity") public List<HallBookingDTO> capacity(@RequestParam Integer minCapacity){return service.reportCapacity(minCapacity);}
 @GetMapping("/reports/status") public List<HallBookingDTO> status(@RequestParam String status){return service.reportStatus(status);}
}
