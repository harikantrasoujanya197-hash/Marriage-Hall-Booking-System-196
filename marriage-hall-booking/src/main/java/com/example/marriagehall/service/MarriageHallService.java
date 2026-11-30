package com.example.marriagehall.service;
import com.example.marriagehall.dto.HallBookingDTO;
import java.time.LocalDate; import java.util.List;
public interface MarriageHallService {
  HallBookingDTO create(HallBookingDTO dto); List<HallBookingDTO> getAll(); HallBookingDTO getById(Integer id);
  HallBookingDTO update(Integer id, HallBookingDTO dto); void delete(Integer id);
  List<HallBookingDTO> reportDates(LocalDate start, LocalDate end);
  List<HallBookingDTO> reportCapacity(Integer minCapacity); List<HallBookingDTO> reportStatus(String status);
}
