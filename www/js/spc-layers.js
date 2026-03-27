// ════════════════════════════════════════════════
//  SPC LAYERS
// ════════════════════════════════════════════════
const SPC_LAYERS = [
  { name: 'Day 1 Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cat.nolyr.geojson' },
  { name: 'Day 1 Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cat.lyr.geojson' },
  { name: 'Day 1 Tornado No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_torn.nolyr.geojson' },
  { name: 'Day 1 Tornado Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_torn.lyr.geojson' },
  { name: 'Day 1 Significant Tornado No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cigtorn.nolyr.geojson' },
  { name: 'Day 1 Significant Tornado Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cigtorn.lyr.geojson' },
  { name: 'Day 1 Hail No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_hail.nolyr.geojson' },
  { name: 'Day 1 Hail Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_hail.lyr.geojson' },
  { name: 'Day 1 Significant Hail No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cighail.nolyr.geojson' },
  { name: 'Day 1 Significant Hail Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cighail.lyr.geojson' },
  { name: 'Day 1 Wind No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_wind.nolyr.geojson' },
  { name: 'Day 1 Wind Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_wind.lyr.geojson' },
  { name: 'Day 1 Significant Wind No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cigwind.nolyr.geojson' },
  { name: 'Day 1 Significant Wind Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day1otlk_cigwind.lyr.geojson' },
  { name: 'Day 2 Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cat.nolyr.geojson' },
  { name: 'Day 2 Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cat.lyr.geojson' },
  { name: 'Day 2 Tornado No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_torn.nolyr.geojson' },
  { name: 'Day 2 Tornado Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_torn.lyr.geojson' },
  { name: 'Day 2 Significant Tornado No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cigtorn.nolyr.geojson' },
  { name: 'Day 2 Significant Tornado Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cigtorn.lyr.geojson' },
  { name: 'Day 2 Hail No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_hail.nolyr.geojson' },
  { name: 'Day 2 Hail Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_hail.lyr.geojson' },
  { name: 'Day 2 Significant Hail No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cighail.nolyr.geojson' },
  { name: 'Day 2 Significant Hail Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cighail.lyr.geojson' },
  { name: 'Day 2 Wind No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_wind.nolyr.geojson' },
  { name: 'Day 2 Wind Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_wind.lyr.geojson' },
  { name: 'Day 2 Significant Wind No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cigwind.nolyr.geojson' },
  { name: 'Day 2 Significant Wind Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day2otlk_cigwind.lyr.geojson' },
  { name: 'Day 3 Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_cat.nolyr.geojson' },
  { name: 'Day 3 Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_cat.lyr.geojson' },
  { name: 'Day 3 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_prob.nolyr.geojson' },
  { name: 'Day 3 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_prob.lyr.geojson' },
  { name: 'Day 3 Significant Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_cigprob.nolyr.geojson' },
  { name: 'Day 3 Significant Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/outlook/day3otlk_cigprob.lyr.geojson' },
  { name: 'Day 4 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day4prob.nolyr.geojson' },
  { name: 'Day 4 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day4prob.lyr.geojson' },
  { name: 'Day 5 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day5prob.nolyr.geojson' },
  { name: 'Day 5 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day5prob.lyr.geojson' },
  { name: 'Day 6 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day6prob.nolyr.geojson' },
  { name: 'Day 6 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day6prob.lyr.geojson' },
  { name: 'Day 7 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day7prob.nolyr.geojson' },
  { name: 'Day 7 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day7prob.lyr.geojson' },
  { name: 'Day 8 Probabilistic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day8prob.nolyr.geojson' },
  { name: 'Day 8 Probabilistic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/day4-8/day8prob.lyr.geojson' },
  { name: 'Day 1 FireWX DryT No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day1fw_dryt.nolyr.geojson' },
  { name: 'Day 1 FireWX DryT Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day1fw_dryt.lyr.geojson' },
  { name: 'Day 1 FireWX WindRH No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day1fw_windrh.nolyr.geojson' },
  { name: 'Day 1 FireWX WindRH Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day1fw_windrh.lyr.geojson' },
  { name: 'Day 2 FireWX DryT No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day2fw_dryt.nolyr.geojson' },
  { name: 'Day 2 FireWX DryT Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day2fw_dryt.lyr.geojson' },
  { name: 'Day 2 FireWX WindRH No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day2fw_windrh.nolyr.geojson' },
  { name: 'Day 2 FireWX WindRH Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/fire_wx/day2fw_windrh.lyr.geojson' },
  { name: 'Day 3 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_drytcat.nolyr.geojson' },
  { name: 'Day 3 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_drytcat.lyr.geojson' },
  { name: 'Day 3 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_drytprob.nolyr.geojson' },
  { name: 'Day 3 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_drytprob.lyr.geojson' },
  { name: 'Day 3 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_windrhcat.nolyr.geojson' },
  { name: 'Day 3 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_windrhcat.lyr.geojson' },
  { name: 'Day 3 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_windrhprob.nolyr.geojson' },
  { name: 'Day 3 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day3fw_windrhprob.lyr.geojson' },
  { name: 'Day 4 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_drytcat.nolyr.geojson' },
  { name: 'Day 4 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_drytcat.lyr.geojson' },
  { name: 'Day 4 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_drytprob.nolyr.geojson' },
  { name: 'Day 4 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_drytprob.lyr.geojson' },
  { name: 'Day 4 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_windrhcat.nolyr.geojson' },
  { name: 'Day 4 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_windrhcat.lyr.geojson' },
  { name: 'Day 4 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_windrhprob.nolyr.geojson' },
  { name: 'Day 4 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day4fw_windrhprob.lyr.geojson' },
  { name: 'Day 5 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_drytcat.nolyr.geojson' },
  { name: 'Day 5 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_drytcat.lyr.geojson' },
  { name: 'Day 5 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_drytprob.nolyr.geojson' },
  { name: 'Day 5 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_drytprob.lyr.geojson' },
  { name: 'Day 5 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_windrhcat.nolyr.geojson' },
  { name: 'Day 5 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_windrhcat.lyr.geojson' },
  { name: 'Day 5 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_windrhprob.nolyr.geojson' },
  { name: 'Day 5 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day5fw_windrhprob.lyr.geojson' },
  { name: 'Day 6 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_drytcat.nolyr.geojson' },
  { name: 'Day 6 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_drytcat.lyr.geojson' },
  { name: 'Day 6 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_drytprob.nolyr.geojson' },
  { name: 'Day 6 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_drytprob.lyr.geojson' },
  { name: 'Day 6 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_windrhcat.nolyr.geojson' },
  { name: 'Day 6 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_windrhcat.lyr.geojson' },
  { name: 'Day 6 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_windrhprob.nolyr.geojson' },
  { name: 'Day 6 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day6fw_windrhprob.lyr.geojson' },
  { name: 'Day 7 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_drytcat.nolyr.geojson' },
  { name: 'Day 7 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_drytcat.lyr.geojson' },
  { name: 'Day 7 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_drytprob.nolyr.geojson' },
  { name: 'Day 7 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_drytprob.lyr.geojson' },
  { name: 'Day 7 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_windrhcat.nolyr.geojson' },
  { name: 'Day 7 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_windrhcat.lyr.geojson' },
  { name: 'Day 7 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_windrhprob.nolyr.geojson' },
  { name: 'Day 7 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day7fw_windrhprob.lyr.geojson' },
  { name: 'Day 8 FireWX DryT Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_drytcat.nolyr.geojson' },
  { name: 'Day 8 FireWX DryT Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_drytcat.lyr.geojson' },
  { name: 'Day 8 FireWX DryT Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_drytprob.nolyr.geojson' },
  { name: 'Day 8 FireWX DryT Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_drytprob.lyr.geojson' },
  { name: 'Day 8 FireWX WindRH Categorical No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_windrhcat.nolyr.geojson' },
  { name: 'Day 8 FireWX WindRH Categorical Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_windrhcat.lyr.geojson' },
  { name: 'Day 8 FireWX WindRH Probabilitic No Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_windrhprob.nolyr.geojson' },
  { name: 'Day 8 FireWX WindRH Probabilitic Layered GeoJSON', url: 'https://www.spc.noaa.gov/products/exper/fire_wx/day8fw_windrhprob.lyr.geojson' }
];

function populateSPCLayers() {
  const severeSelect = document.getElementById('spcSevereSelect');
  const fireSelect = document.getElementById('spcFireSelect');

  SPC_LAYERS.forEach(layer => {
    const opt = document.createElement('option');
    opt.value = layer.url;
    opt.textContent = layer.name;
    if (layer.name.includes('FireWX')) {
      fireSelect.appendChild(opt);
    } else {
      severeSelect.appendChild(opt);
    }
  });
}

async function fetchFromSPCLayer(sourceId) {
  const select = document.getElementById(sourceId);
  const url = select.value;
  if (!url) return;

  const otherId = (sourceId === 'spcSevereSelect') ? 'spcFireSelect' : 'spcSevereSelect';
  document.getElementById(otherId).value = '';

  document.getElementById('urlInput').value = url;
  await fetchFromUrl();
  select.value = '';
}

window.addEventListener('DOMContentLoaded', () => {
  populateSPCLayers();

  document.getElementById('spcSevereSelect').addEventListener('change', () => fetchFromSPCLayer('spcSevereSelect'));
  document.getElementById('spcFireSelect').addEventListener('change', () => fetchFromSPCLayer('spcFireSelect'));
});
